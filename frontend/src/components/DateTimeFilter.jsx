import React from 'react';
import { Button } from './ui/button';

const DateTimeFilter = ({ dateFilter, setDateFilter }) => {
    const filterOptions = [
        { value: 'all', label: 'Tất cả', icon: '📅' },
        { value: 'today', label: 'Hôm nay', icon: '📆' },
        { value: 'week', label: 'Tuần này', icon: '📊' },
        { value: 'month', label: 'Tháng này', icon: '🗓️' },
    ];

    return (
        <div className="bg-white rounded-2xl shadow-md p-6 border border-border">
            <h3 className="text-lg font-semibold text-foreground mb-4">Lọc theo thời gian</h3>
            <div className="flex flex-wrap gap-2">
                {filterOptions.map((option) => (
                    <Button
                        key={option.value}
                        variant={dateFilter === option.value ? 'default' : 'outline'}
                        onClick={() => setDateFilter(option.value)}
                        className={`flex items-center gap-2 ${dateFilter === option.value
                                ? 'bg-primary hover:bg-primary-dark'
                                : ''
                            }`}
                    >
                        <span>{option.icon}</span>
                        <span>{option.label}</span>
                    </Button>
                ))}
            </div>
        </div>
    );
};

export default DateTimeFilter;
