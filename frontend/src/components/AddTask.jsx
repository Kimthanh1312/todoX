import React, { useState } from "react";
import { Card } from "./ui/card";
import { Input } from "./ui/input";
import { Plus } from "lucide-react";
import { Button } from "./ui/button";
import api from "@/lib/axios";
import { toast } from "sonner";

const AddTask = ({ handleNewTaskAdded }) => { // nhận callback từ cha
  const [newTaskTitle, setNewTaskTitle] = useState("");

  const addTasks = async () => {
    if (!newTaskTitle.trim()) {
      toast.error("Bạn cần nhập nội dung của nhiệm vụ.");
      return; // thoát sớm nếu input trống
    }

    try {
      await api.post("/tasks", { title: newTaskTitle.trim() });
      toast.success(`Nhiệm vụ "${newTaskTitle.trim()}" đã được thêm thành công!`);

      handleNewTaskAdded?.(); // gọi callback nếu có
      setNewTaskTitle("");
    } catch (error) {
      console.error("Lỗi xảy ra khi thêm task:", error);
      toast.error("Lỗi xảy ra khi thêm nhiệm vụ mới.");
    }
  };

  const handleKeyPress = (event) => {
    if (event.key === "Enter") {
      addTasks();
    }
  };

  return (
    <Card className="p-6 border-0 bg-gradient-card shadow-custom-lg">
      <div className="flex flex-col gap-3 sm:flex-row">
        <Input
          type="text"
          placeholder="Cần phải làm gì?"
          className="h-12 text-base bg-slate-50 sm:flex-1 border-border/50 focus:border-primary/50 focus:ring-primary/20"
          value={newTaskTitle}
          onChange={(e) => setNewTaskTitle(e.target.value)}
          onKeyPress={handleKeyPress}
        />
        <Button 
        variant="gradient" 
        size="xl" 
        className="px-6" 
        onClick={addTasks}
        disabled={!newTaskTitle.trim()}
        >
          <Plus className="size-5" />
          Thêm
        </Button>
      </div>
    </Card>
  );
};

export default AddTask;
