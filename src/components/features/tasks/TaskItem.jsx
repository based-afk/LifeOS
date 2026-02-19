import { Edit, Delete, Trash } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";

export default function TaskItem({ task, onToggle, onUpdate }) {
  let [isEditing, setIsEditing] = useState(false);
  let [editValue, setEditValue] = useState(task.title);
  function handleSave() {
    onUpdate(task.id, editValue);
    setIsEditing(false);
  }
  return (
    <div className="flex items-center justify-between p-4 rounded-md">
      <div className="flex items-center gap-3">
        <Checkbox
          checked={task.completed}
          onCheckedChange={(checked) => {
            console.log("Checkbox clicked:", checked);
            onToggle(task.id);
          }}
        />
        {isEditing ? (
          <Textarea
            className="border px-2 py-1 rounded w-full"
            placeholder={task.title}
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSave();
            }}
          />
        ) : (
          <span
            className={
              task.completed ? "line-through text-muted-foreground" : ""
            }
          >
            {task.title}
          </span>
        )}
      </div>

      <div className="flex gap-2">
        {isEditing ? (
          <Button variant="secondary" className="p-4" onClick={handleSave}>
            <Edit />
            Edit
          </Button>
        ) : (
          <Button
            variant="secondary"
            className="p-4"
            onClick={() => {
              setIsEditing(true);
            }}
          >
            <Edit />
            Edit
          </Button>
        )}

        <Button variant="destructive" className="p-4">
          <Trash />
          Delete
        </Button>
      </div>
    </div>
  );
}
