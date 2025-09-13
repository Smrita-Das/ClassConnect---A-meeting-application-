import { Route, Routes, Link } from 'react-router-dom'
"use client"
import * as React from "react"
import { useState } from 'react'
import axios from 'axios'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

import { ChevronDownIcon } from "lucide-react"
import { Calendar } from "@/components/ui/calendar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { SignedIn, SignedOut, SignInButton, UserButton } from '@clerk/clerk-react';
import Home from '../pages/Home'




function Navbar() {
  let url = 'https://meeting-application-7965c-default-rtdb.asia-southeast1.firebasedatabase.app/'
  let titleInput = React.useRef(null);
  let timeInput = React.useRef(null);

  const [open, setOpen] = React.useState(false);
  const [date, setDate] = React.useState(undefined);

  function handleSubmit() {
       axios.post(`${url}meetings.json`, {
        title: titleInput.current.value,
        date: date.toLocaleDateString(),
        time: timeInput.current.value
       }).then(()=>{
        console.log('Meeting added');
       })
  }
  return (
    <>
      <div className="border-b border-neutral-100 py-3 sticky top-0 bg-white ">
         <div className="max-w-4xl mx-auto flex justify-between items-center">
            <Link to="/">ClassConnect</Link>
            <div className="flex gap-4 items-center">
                  <Link to="/previous">Past meetings</Link>
                  <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline">Add meeting</Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Add New Meeting</SheetTitle>
          <SheetDescription>
            Create new meetings with your team. Click Add meeting when you are done.
          </SheetDescription>
        </SheetHeader>
        <div className="grid flex-1 auto-rows-min gap-6 px-4">
          <div className="grid gap-3">
            <Label htmlFor="sheet-demo-name">Title</Label>
            <Input ref={titleInput} id="sheet-demo-name" placeholder='Meeting title' />
          </div>
          <div className="grid gap-3">
           
      <div className="flex gap-4">
            <div className="flex flex-col gap-3">
              <Label htmlFor="date-picker" className="px-1">
                Date
              </Label>
              <Popover open={open} onOpenChange={setOpen}>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    id="date-picker"
                    className="w-32 justify-between font-normal"
                  >
                    {date ? date.toLocaleDateString() : "Select date"}
                    <ChevronDownIcon />
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto overflow-hidden p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={date}
                    captionLayout="dropdown"
                    onSelect={(day) => {
                      if(day instanceof Date) {
                        setDate(day)
                      }else{
                        setDate(undefined)
                      }
                    }}
                  />
                </PopoverContent>
              </Popover>
            </div>
            <div className="flex flex-col gap-3">
              <Label htmlFor="time-picker" className="px-1">
                Time
              </Label>
              <Input ref={timeInput}
                type="time"
                id="time-picker"
                step="1"
                defaultValue="10:30:00"
                className="bg-background appearance-none [&::-webkit-calendar-picker-indicator]:hidden [&::-webkit-calendar-picker-indicator]:appearance-none"
              />
            </div>
          </div>
          
          </div>
        </div>
      <SheetFooter>
          <Button onClick={handleSubmit} type="submit">Add meeting</Button>
          <SheetClose asChild>
            <Button variant="outline">Close</Button>
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
                  
            </div>

    <div className="">
      <div className="">
        <header className=''>
          <SignedOut>
            <SignInButton />
          </SignedOut>
          <SignedIn>
            <UserButton />
          </SignedIn>
        </header>
      </div>
    </div>


         </div>
         </div>
         



    
    </>
  )
}

export default Navbar
