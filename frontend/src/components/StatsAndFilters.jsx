import React from 'react';
import { Badge } from './ui/badge';
import {
    Command,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
} from "./ui/command";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "./ui/popover";
import { Button } from './ui/button';

const StatsAndFilters = ({ tasks, filter, setFilter, searchTerm, setSearchTerm }) => {
    const [open, setOpen] = React.useState(false);

    const stats = {
        total: tasks.length,
        active: tasks.filter(task => task.status === 'active').length,
        completed: tasks.filter(task => task.status === 'complete').length,
    };

    const filterOptions = [
        { value: 'all', label: 'Tất cả', icon: '📋' },
        { value: 'active', label: 'Đang thực hiện', icon: '⏳' },
        { value: 'complete', label: 'Hoàn thành', icon: '✅' },
    ];

    const currentFilter = filterOptions.find(option => option.value === filter);

    return (
        <div className="bg-white rounded-2xl shadow-md p-6 border border-border">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Stats Section */}
                <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-foreground">Thống kê</h3>
                    <div className="grid grid-cols-3 gap-4">
                        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-4 text-center border border-blue-200">
                            <div className="text-3xl font-bold text-blue-600">{stats.total}</div>
                            <div className="text-sm text-blue-700 mt-1">Tổng số</div>
                        </div>
                        <div className="bg-gradient-to-br from-amber-50 to-amber-100 rounded-xl p-4 text-center border border-amber-200">
                            <div className="text-3xl font-bold text-amber-600">{stats.active}</div>
                            <div className="text-sm text-amber-700 mt-1">Đang làm</div>
                        </div>
                        <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-4 text-center border border-green-200">
                            <div className="text-3xl font-bold text-green-600">{stats.completed}</div>
                            <div className="text-sm text-green-700 mt-1">Hoàn thành</div>
                        </div>
                    </div>
                </div>

                {/* Filter Section */}
                <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-foreground">Bộ lọc & Tìm kiếm</h3>
                    <div className="space-y-3">
                        <div>
                            <label className="block text-sm font-medium text-muted-foreground mb-2">
                                Trạng thái
                            </label>
                            <Popover open={open} onOpenChange={setOpen}>
                                <PopoverTrigger asChild>
                                    <Button
                                        variant="outline"
                                        role="combobox"
                                        aria-expanded={open}
                                        className="w-full justify-between"
                                    >
                                        <span className="flex items-center gap-2">
                                            <span>{currentFilter?.icon}</span>
                                            <span>{currentFilter?.label}</span>
                                        </span>
                                        <svg className="ml-2 h-4 w-4 shrink-0 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                        </svg>
                                    </Button>
                                </PopoverTrigger>
                                <PopoverContent className="w-[200px] p-0">
                                    <Command>
                                        <CommandList>
                                            <CommandGroup>
                                                {filterOptions.map((option) => (
                                                    <CommandItem
                                                        key={option.value}
                                                        value={option.value}
                                                        onSelect={(value) => {
                                                            setFilter(value);
                                                            setOpen(false);
                                                        }}
                                                    >
                                                        <span className="flex items-center gap-2">
                                                            <span>{option.icon}</span>
                                                            <span>{option.label}</span>
                                                        </span>
                                                        {filter === option.value && (
                                                            <svg className="ml-auto h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                                                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                                            </svg>
                                                        )}
                                                    </CommandItem>
                                                ))}
                                            </CommandGroup>
                                        </CommandList>
                                    </Command>
                                </PopoverContent>
                            </Popover>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-muted-foreground mb-2">
                                Tìm kiếm
                            </label>
                            <div className="relative">
                                <svg className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                </svg>
                                <input
                                    type="text"
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    placeholder="Tìm kiếm công việc..."
                                    className="w-full pl-10 pr-4 py-2 border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StatsAndFilters;
