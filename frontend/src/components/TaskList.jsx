import React, { useState } from 'react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "./ui/dialog";
import { Input } from './ui/input';
import { toast } from 'sonner';

const TaskList = ({ tasks, onTaskUpdated, onTaskDeleted }) => {
    const [editingTask, setEditingTask] = useState(null);
    const [editTitle, setEditTitle] = useState('');
    const [deletingTaskId, setDeletingTaskId] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleToggleStatus = async (task) => {
        const newStatus = task.status === 'active' ? 'complete' : 'active';
        const completeAt = newStatus === 'complete' ? new Date() : null;

        try {
            const response = await fetch(`http://localhost:5001/api/tasks/${task._id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    title: task.title,
                    status: newStatus,
                    completeAt: completeAt,
                }),
            });

            if (!response.ok) {
                throw new Error('Không thể cập nhật trạng thái');
            }

            const updatedTask = await response.json();
            toast.success(newStatus === 'complete' ? 'Đã hoàn thành!' : 'Đã đánh dấu chưa hoàn thành');
            onTaskUpdated && onTaskUpdated(updatedTask);
        } catch (error) {
            console.error('Error updating task status:', error);
            toast.error('Có lỗi xảy ra khi cập nhật trạng thái');
        }
    };

    const handleEditTask = (task) => {
        setEditingTask(task);
        setEditTitle(task.title);
    };

    const handleSaveEdit = async () => {
        if (!editTitle.trim()) {
            toast.error('Tiêu đề không được để trống');
            return;
        }

        setIsSubmitting(true);
        try {
            const response = await fetch(`http://localhost:5001/api/tasks/${editingTask._id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    title: editTitle.trim(),
                    status: editingTask.status,
                    completeAt: editingTask.completeAt,
                }),
            });

            if (!response.ok) {
                throw new Error('Không thể cập nhật công việc');
            }

            const updatedTask = await response.json();
            toast.success('Đã cập nhật công việc!');
            onTaskUpdated && onTaskUpdated(updatedTask);
            setEditingTask(null);
            setEditTitle('');
        } catch (error) {
            console.error('Error updating task:', error);
            toast.error('Có lỗi xảy ra khi cập nhật công việc');
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleDeleteTask = async (taskId) => {
        setIsSubmitting(true);
        try {
            const response = await fetch(`http://localhost:5001/api/tasks/${taskId}`, {
                method: 'DELETE',
            });

            if (!response.ok) {
                throw new Error('Không thể xóa công việc');
            }

            toast.success('Đã xóa công việc!');
            onTaskDeleted && onTaskDeleted(taskId);
            setDeletingTaskId(null);
        } catch (error) {
            console.error('Error deleting task:', error);
            toast.error('Có lỗi xảy ra khi xóa công việc');
        } finally {
            setIsSubmitting(false);
        }
    };

    const formatDate = (dateString) => {
        if (!dateString) return '';
        const date = new Date(dateString);
        return date.toLocaleString('vi-VN', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit',
        });
    };

    if (tasks.length === 0) {
        return (
            <div className="bg-white rounded-2xl shadow-md p-12 border border-border text-center">
                <svg className="mx-auto h-24 w-24 text-muted-foreground mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <h3 className="text-xl font-semibold text-foreground mb-2">Chưa có công việc nào</h3>
                <p className="text-muted-foreground">Hãy thêm công việc đầu tiên của bạn!</p>
            </div>
        );
    }

    return (
        <>
            <div className="space-y-3">
                {tasks.map((task, index) => (
                    <Card key={task._id} className="hover:shadow-lg transition-shadow duration-200 border-border">
                        <CardContent className="p-4">
                            <div className="flex items-start gap-4">
                                {/* Checkbox */}
                                <button
                                    onClick={() => handleToggleStatus(task)}
                                    className={`mt-1 flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${task.status === 'complete'
                                            ? 'bg-green-500 border-green-500'
                                            : 'border-gray-300 hover:border-primary'
                                        }`}
                                >
                                    {task.status === 'complete' && (
                                        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                        </svg>
                                    )}
                                </button>

                                {/* Task Content */}
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-start justify-between gap-3">
                                        <div className="flex-1">
                                            <h3 className={`text-base font-medium ${task.status === 'complete' ? 'line-through text-muted-foreground' : 'text-foreground'
                                                }`}>
                                                #{index + 1}. {task.title}
                                            </h3>
                                            <div className="flex flex-wrap items-center gap-3 mt-2 text-sm text-muted-foreground">
                                                <span className="flex items-center gap-1">
                                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                    </svg>
                                                    Tạo: {formatDate(task.createdAt)}
                                                </span>
                                                {task.completeAt && (
                                                    <span className="flex items-center gap-1 text-green-600">
                                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                        </svg>
                                                        Hoàn thành: {formatDate(task.completeAt)}
                                                    </span>
                                                )}
                                            </div>
                                        </div>

                                        {/* Status Badge */}
                                        <Badge variant={task.status === 'complete' ? 'default' : 'secondary'}>
                                            {task.status === 'complete' ? '✅ Hoàn thành' : '⏳ Đang làm'}
                                        </Badge>
                                    </div>
                                </div>

                                {/* Actions */}
                                <div className="flex items-center gap-2 flex-shrink-0">
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        onClick={() => handleEditTask(task)}
                                        className="text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                                    >
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                        </svg>
                                    </Button>
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        onClick={() => setDeletingTaskId(task._id)}
                                        className="text-red-600 hover:text-red-700 hover:bg-red-50"
                                    >
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                        </svg>
                                    </Button>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* Edit Dialog */}
            <Dialog open={!!editingTask} onOpenChange={() => setEditingTask(null)}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Chỉnh sửa công việc</DialogTitle>
                        <DialogDescription>
                            Cập nhật thông tin công việc của bạn
                        </DialogDescription>
                    </DialogHeader>
                    <div className="py-4">
                        <Input
                            value={editTitle}
                            onChange={(e) => setEditTitle(e.target.value)}
                            placeholder="Nhập tiêu đề công việc..."
                            disabled={isSubmitting}
                        />
                    </div>
                    <DialogFooter>
                        <Button variant="outline" onClick={() => setEditingTask(null)} disabled={isSubmitting}>
                            Hủy
                        </Button>
                        <Button onClick={handleSaveEdit} disabled={isSubmitting}>
                            {isSubmitting ? 'Đang lưu...' : 'Lưu'}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            {/* Delete Confirmation Dialog */}
            <Dialog open={!!deletingTaskId} onOpenChange={() => setDeletingTaskId(null)}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Xác nhận xóa</DialogTitle>
                        <DialogDescription>
                            Bạn có chắc chắn muốn xóa công việc này? Hành động này không thể hoàn tác.
                        </DialogDescription>
                    </DialogHeader>
                    <DialogFooter>
                        <Button variant="outline" onClick={() => setDeletingTaskId(null)} disabled={isSubmitting}>
                            Hủy
                        </Button>
                        <Button
                            variant="destructive"
                            onClick={() => handleDeleteTask(deletingTaskId)}
                            disabled={isSubmitting}
                        >
                            {isSubmitting ? 'Đang xóa...' : 'Xóa'}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </>
    );
};

export default TaskList;
