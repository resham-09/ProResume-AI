
import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Button } from '@/components/ui/button';
import { GripVertical, Trash2, FileText } from 'lucide-react';
import { cn } from '@/lib/utils';

interface SortableSectionItemProps {
  id: string;
  title: string;
  isActive: boolean;
  icon?: React.ReactNode;
  onClick: () => void;
  onDelete: () => void;
}

export function SortableSectionItem({ id, title, isActive, icon, onClick, onDelete }: SortableSectionItemProps) {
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
        "flex items-center justify-between p-2 mb-2 rounded-md border cursor-pointer hover:bg-secondary/50",
        isActive ? "bg-primary/10 border-primary shadow-sm" : "bg-card",
        isDragging && "shadow-lg opacity-75"
      )}
    >
      <div className="flex items-center flex-grow gap-2 min-w-0" onClick={onClick}> {/* Added min-w-0 for better truncation */}
        <Button variant="ghost" size="sm" {...attributes} {...listeners} className="cursor-grab p-1 flex-shrink-0">
          <GripVertical className="h-4 w-4 text-muted-foreground" />
        </Button>
        {icon || <FileText className="h-4 w-4 text-muted-foreground flex-shrink-0" />}
        <span className="text-sm font-medium truncate flex-grow">{title}</span>
      </div>
      <Button variant="ghost" size="icon" onClick={(e) => { e.stopPropagation(); onDelete(); }} className="p-1 h-7 w-7 text-destructive/70 hover:text-destructive flex-shrink-0">
        <Trash2 className="h-4 w-4" />
      </Button>
    </div>
  );
}

