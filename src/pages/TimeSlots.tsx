import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { timeSlots } from "@/lib/mockData";
import { Search, Plus, Filter, MoreHorizontal, Clock, Calendar, MapPin, User } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useState } from "react";

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

const TimeSlots = () => {
  const [selectedDay, setSelectedDay] = useState<string>('all');

  const filteredSlots = selectedDay === 'all' 
    ? timeSlots 
    : timeSlots.filter(slot => slot.day === selectedDay);

  const getTypeBadge = (type: string) => {
    const colors: Record<string, string> = {
      'lesson': 'bg-primary/10 text-primary border-primary/20',
      'practical': 'bg-success/10 text-success border-success/20',
      'games': 'bg-warning/10 text-warning border-warning/20',
    };
    return (
      <Badge variant="outline" className={colors[type] || ''}>
        {type}
      </Badge>
    );
  };

  const getDayColor = (day: string) => {
    const colors: Record<string, string> = {
      'Monday': 'bg-primary',
      'Tuesday': 'bg-secondary',
      'Wednesday': 'bg-success',
      'Thursday': 'bg-warning',
      'Friday': 'bg-accent',
    };
    return colors[day] || 'bg-muted';
  };

  return (
    <DashboardLayout>
      {/* Hero Header */}
      <div className="mb-8">
        <h1 className="text-4xl md:text-5xl font-bold font-serif tracking-tight text-primary uppercase">
          Time Slots Dashboard
        </h1>
        <div className="h-1 w-24 bg-gradient-to-r from-primary to-accent mt-3 rounded-full" />
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <Card>
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 rounded-xl bg-primary/10">
              <Clock className="w-6 h-6 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-bold font-serif">{timeSlots.length}</p>
              <p className="text-sm text-muted-foreground">Total Slots</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 rounded-xl bg-success/10">
              <Calendar className="w-6 h-6 text-success" />
            </div>
            <div>
              <p className="text-2xl font-bold font-serif">5</p>
              <p className="text-sm text-muted-foreground">Days Active</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 rounded-xl bg-warning/10">
              <MapPin className="w-6 h-6 text-warning" />
            </div>
            <div>
              <p className="text-2xl font-bold font-serif">6</p>
              <p className="text-sm text-muted-foreground">Rooms Used</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 rounded-xl bg-accent/20">
              <User className="w-6 h-6 text-accent-foreground" />
            </div>
            <div>
              <p className="text-2xl font-bold font-serif">5</p>
              <p className="text-sm text-muted-foreground">Teachers Scheduled</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Actions Bar */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input placeholder="Search time slots..." className="pl-10" />
        </div>
        <Select value={selectedDay} onValueChange={setSelectedDay}>
          <SelectTrigger className="w-40">
            <SelectValue placeholder="Filter by day" />
          </SelectTrigger>
          <SelectContent className="bg-popover">
            <SelectItem value="all">All Days</SelectItem>
            {days.map(day => (
              <SelectItem key={day} value={day}>{day}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <div className="flex gap-2">
          <Button variant="outline">
            <Filter className="w-4 h-4 mr-2" />
            Filter
          </Button>
          <Button className="bg-primary hover:bg-primary/90">
            <Plus className="w-4 h-4 mr-2" />
            Add Slot
          </Button>
        </div>
      </div>

      {/* Time Slots Table */}
      <Card className="data-table">
        <CardHeader>
          <CardTitle className="text-lg font-serif">All Time Slots</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50">
                <TableHead>Day</TableHead>
                <TableHead>Time</TableHead>
                <TableHead>Subject</TableHead>
                <TableHead>Teacher</TableHead>
                <TableHead>Room</TableHead>
                <TableHead>Type</TableHead>
                <TableHead className="w-12"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredSlots.map((slot) => (
                <TableRow key={slot.id} className="hover:bg-muted/30">
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${getDayColor(slot.day)}`} />
                      <span className="font-medium">{slot.day}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-muted-foreground" />
                      <span className="font-mono">{slot.startTime} - {slot.endTime}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className="font-mono">
                      {slot.subject}
                    </Badge>
                  </TableCell>
                  <TableCell>{slot.teacher}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-muted-foreground" />
                      <span>{slot.room}</span>
                    </div>
                  </TableCell>
                  <TableCell>{getTypeBadge(slot.type)}</TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="bg-popover">
                        <DropdownMenuItem>View Details</DropdownMenuItem>
                        <DropdownMenuItem>Edit Slot</DropdownMenuItem>
                        <DropdownMenuItem>Duplicate</DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive">Delete</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </DashboardLayout>
  );
};

export default TimeSlots;
