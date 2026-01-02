import React, { useState, useEffect } from "react";
import Header from "../components/Header";
import AddTask from "../components/AddTask";
import StatsAndFilters from "../components/StatsAndFilters";
import DateTimeFilter from "../components/DateTimeFilter";
import TaskList from "../components/TaskList";
import TaskListPagination from "../components/TaskListPagination";
import Footer from "../components/Footer";
import { toast } from "sonner";

const HomePage = () => {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('all');
    const [dateFilter, setDateFilter] = useState('all');
    const [searchTerm, setSearchTerm] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const tasksPerPage = 10;

    // Fetch tasks from API
    useEffect(() => {
        fetchTasks();
    }, []);

    const fetchTasks = async () => {
        try {
            const response = await fetch('http://localhost:5001/api/tasks');
            if (!response.ok) {
                throw new Error('Không thể tải danh sách công việc');
            }
            const data = await response.json();
            setTasks(data);
        } catch (error) {
            console.error('Error fetching tasks:', error);
            toast.error('Có lỗi xảy ra khi tải danh sách công việc');
        } finally {
            setLoading(false);
        }
    };

    // Filter tasks by status
    const getFilteredTasks = () => {
        let filtered = tasks;

        // Filter by status
        if (filter !== 'all') {
            filtered = filtered.filter(task => task.status === filter);
        }

        // Filter by search term
        if (searchTerm.trim()) {
            filtered = filtered.filter(task =>
                task.title.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        // Filter by date
        if (dateFilter !== 'all') {
            const now = new Date();
            const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

            filtered = filtered.filter(task => {
                const taskDate = new Date(task.createdAt);
                const taskDateOnly = new Date(taskDate.getFullYear(), taskDate.getMonth(), taskDate.getDate());

                if (dateFilter === 'today') {
                    return taskDateOnly.getTime() === today.getTime();
                } else if (dateFilter === 'week') {
                    const weekAgo = new Date(today);
                    weekAgo.setDate(weekAgo.getDate() - 7);
                    return taskDateOnly >= weekAgo;
                } else if (dateFilter === 'month') {
                    const monthAgo = new Date(today);
                    monthAgo.setMonth(monthAgo.getMonth() - 1);
                    return taskDateOnly >= monthAgo;
                }
                return true;
            });
        }

        return filtered;
    };

    const filteredTasks = getFilteredTasks();

    // Pagination
    const totalPages = Math.ceil(filteredTasks.length / tasksPerPage);
    const indexOfLastTask = currentPage * tasksPerPage;
    const indexOfFirstTask = indexOfLastTask - tasksPerPage;
    const currentTasks = filteredTasks.slice(indexOfFirstTask, indexOfLastTask);

    // Reset to page 1 when filters change
    useEffect(() => {
        setCurrentPage(1);
    }, [filter, dateFilter, searchTerm]);

    const handleTaskAdded = (newTask) => {
        setTasks([newTask, ...tasks]);
    };

    const handleTaskUpdated = (updatedTask) => {
        setTasks(tasks.map(task =>
            task._id === updatedTask._id ? updatedTask : task
        ));
    };

    const handleTaskDeleted = (taskId) => {
        setTasks(tasks.filter(task => task._id !== taskId));
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-background">
                <div className="text-center">
                    <svg className="animate-spin h-12 w-12 text-primary mx-auto mb-4" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <p className="text-muted-foreground">Đang tải...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen flex flex-col bg-background">
            <Header />

            <main className="flex-1 container mx-auto px-4 py-8">
                <div className="max-w-6xl mx-auto space-y-6">
                    {/* Add Task Section */}
                    <AddTask onTaskAdded={handleTaskAdded} />

                    {/* Stats and Filters */}
                    <StatsAndFilters
                        tasks={tasks}
                        filter={filter}
                        setFilter={setFilter}
                        searchTerm={searchTerm}
                        setSearchTerm={setSearchTerm}
                    />

                    {/* Date/Time Filter */}
                    <DateTimeFilter
                        dateFilter={dateFilter}
                        setDateFilter={setDateFilter}
                    />

                    {/* Task List */}
                    <div>
                        <div className="mb-4 flex items-center justify-between flex-wrap gap-3">
                            <h2 className="text-2xl font-bold text-foreground">
                                Danh sách công việc
                                {filteredTasks.length > 0 && (
                                    <span className="text-muted-foreground text-lg ml-2">
                                        ({filteredTasks.length} công việc)
                                    </span>
                                )}
                            </h2>

                            {/* Pagination Info */}
                            {filteredTasks.length > 0 && (
                                <div className="text-sm text-muted-foreground">
                                    Hiển thị {indexOfFirstTask + 1}-{Math.min(indexOfLastTask, filteredTasks.length)} trong tổng số {filteredTasks.length}
                                </div>
                            )}
                        </div>

                        <TaskList
                            tasks={currentTasks}
                            onTaskUpdated={handleTaskUpdated}
                            onTaskDeleted={handleTaskDeleted}
                        />

                        {/* Pagination */}
                        {filteredTasks.length > 0 && (
                            <div className="mt-6">
                                {totalPages > 1 ? (
                                    <TaskListPagination
                                        currentPage={currentPage}
                                        totalPages={totalPages}
                                        onPageChange={setCurrentPage}
                                    />
                                ) : (
                                    <div className="bg-white rounded-2xl shadow-md p-4 border border-border">
                                        <div className="text-center text-sm text-muted-foreground">
                                            Trang 1 / 1 • Tổng {filteredTasks.length} công việc
                                        </div>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default HomePage;