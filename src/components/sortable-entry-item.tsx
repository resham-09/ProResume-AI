import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Button } from '@/components/ui/button';
import { GripVertical, Trash2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface SortableEntryItemProps {
  id: string;
  title: string;
  isActive: boolean;
  onClick: () => void;
  onDelete: () => void;
}

export function SortableEntryItem({ id, title, isActive, onClick, onDelete }: SortableEntryItemProps) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    zIndex: isDragging ? 10 : undefined,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn(
        "flex items-center justify-between p-2 mb-1 rounded-md border cursor-pointer hover:bg-accent/20",
        isActive ? "bg-accent/30 border-accent shadow-inner" : "bg-background",
        isDragging && "shadow-md opacity-75"
      )}
    >
      <div className="flex items-center flex-grow gap-2" onClick={onClick}>
        <Button variant="ghost" size="sm" {...attributes} {...listeners} className="cursor-grab p-1">
          <GripVertical className="h-3 w-3 text-muted-foreground" />
        </Button>
        <span className="text-xs font-medium truncate">{title}</span>
      </div>
      <Button variant="ghost" size="icon" onClick={(e) => { e.stopPropagation(); onDelete(); }} className="p-1 h-6 w-6 text-destructive/60 hover:text-destructive">
        <Trash2 className="h-3 w-3" />
      </Button>
    </div>
  );
}
