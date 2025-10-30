import AddTask from '@/components/AddTask';
import Header from '@/components/Header';
import DateTimeFilter from '@/components/DateTimeFilter';
import TaskList from '@/components/TaskList';
import TaskListPagination from '@/components/TaskListPagination';
import Footer from '@/components/Footer';   
import StatsAndFilters from '@/components/StatsAndFilters';
import TaskCard from '@/components/TaskCard';
import TaskEmptyState from '@/components/TaskEmptyState';
import { useState } from 'react';
import { useEffect } from 'react';
import api from '@/lib/axios';
import React from 'react';  
import { toast } from 'sonner';
import { visibleTaskLimit } from "@/lib/data";
import { use } from 'react';


const Homepage = () => {
  const [TaskBuffer, setTaskBuffer] = useState([]);
  const [activeTasksCount, setActiveTasksCount] = useState(0);
  const [completedTasksCount, setCompletedTasksCount] = useState(0);
  const [filter, setFilter] = useState("all");
  const [dateQuery, setDateQuery] = useState("today");
  const [page, setPage] = useState(1);

  useEffect(() => {
    fetchTasks();
  }, [dateQuery]);

  //logic
  const fetchTasks = async () => {
    try {
      const res = await api.get(`/tasks?filter=${dateQuery}`);
      setTaskBuffer(res.data.tasks);
      setActiveTasksCount(res.data.activeCount);
      setCompletedTasksCount(res.data.completedCount);
    } catch (error) {
      console.error('Lỗi xảy ra khi truy xuất tasks:', error);
      toast.error('Lỗi xảy ra khi truy xuất tasks.');
    }
  };

  const handleTaskChanged = () => {
    fetchTasks();
  };


  const handleNext = () => {
    if (page < totalPages) {
      setPage((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    if (page > 1) {
      setPage((prev) => prev - 1);
    }
  };

  const handlePageChange = (newPage) => {
    setPage(newPage);
  };

  // biến
  const filteredTasks = TaskBuffer.filter((task) => {
    switch (filter) {
      case "active":
        return task.status === "active";
      case "completed":
        return task.status === "completed";
      default:
        return true;
    }
  });

  const visibleTasks = filteredTasks.slice(
    (page - 1) * visibleTaskLimit, 
    page * visibleTaskLimit
  );

  const totalPages = Math.ceil(filteredTasks.length / visibleTaskLimit);






  return (
    <div className="min-h-screen w-full bg-[#fefcff] relative">
  {/* Dreamy Sky Pink Glow */}
  <div
    className="absolute inset-0 z-0"
    style={{
      backgroundImage: `
        radial-gradient(circle at 30% 70%, rgba(173, 216, 230, 0.35), transparent 60%),
        radial-gradient(circle at 70% 30%, rgba(255, 182, 193, 0.4), transparent 60%)`,
    }}
  />
    {/* Your Content/Components */}
    <div className="container pt-8 mx-auto relative z-10">
    <div className="w-full max-w-2xl p-6 mx-auto space-y-6">

         {/* Đầu trang */}
         <Header/>

         {/* Tạo nhiệm vụ */}
         <AddTask handleNewTaskAdded={handleTaskChanged} />

         {/* Thống kê và bộ lọc */}
         <StatsAndFilters
            filter={filter}
            setFilter={setFilter}
           completedTasksCount={completedTasksCount}
            activeTasksCount={activeTasksCount}
          />

          {/* Danh sách nhiệm vụ */}
          <TaskList 
          filteredTasks={visibleTasks} 
          filter={filter} 
          handleTaskChanged={handleTaskChanged} />

          {/* Phân trang và Lọc theo Date */}
          <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
            <TaskListPagination
              handleNext={handleNext}
              handlePrev={handlePrev}
              handlePageChange={handlePageChange}
              page={page}
              totalPages={totalPages}
            
            />
            <DateTimeFilter dateQuery={dateQuery} setDateQuery={setDateQuery} />
          </div>

          {/* Chân trang */}
          <Footer
            activeTasksCount={activeTasksCount}
            completedTasksCount={completedTasksCount}
          />
    </div>
    </div>
</div>
    
  );
};

export default Homepage;
