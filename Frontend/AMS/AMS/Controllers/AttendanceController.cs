using Microsoft.AspNetCore.Mvc;
using AMS.Models;

namespace AMS.Controllers
{
    public class AttendanceController : Controller
    {
        /* In-memory attendance list — replace with DbContext in production */
        private static readonly List<AttendanceModels> _attendance = new()
        {
            new AttendanceModels
            {
                StudentId   = "24064780",
                StudentName = "ESTIMO, ZELON MATTHEW CADUCOY",
                CourseYear  = "BSIT - 2ND YEAR",
                Date        = "05-03-26",
                Time        = "10:30AM",
                Status      = "LATE"
            }
        };

        // GET: /Attendance
        [HttpGet]
        public IActionResult Attendance()
        {
            return View("Attendance", _attendance);
        }

        // POST: /Attendance/Add
        [HttpPost]
        public IActionResult Add(AttendanceModels model)
        {
            if (!ModelState.IsValid)
                return View("Attendance", _attendance);

            _attendance.Add(model);
            return RedirectToAction("Attendance");
        }

        // POST: /Attendance/Edit
        [HttpPost]
        public IActionResult Edit(AttendanceModels model)
        {
            if (!ModelState.IsValid)
                return View("Attendance", _attendance);

            var existing = _attendance.FirstOrDefault(a =>
                a.StudentId == model.StudentId &&
                a.Date == model.Date);

            if (existing != null)
            {
                existing.StudentName = model.StudentName;
                existing.CourseYear = model.CourseYear;
                existing.Date = model.Date;
                existing.Time = model.Time;
                existing.Status = model.Status;
            }

            return RedirectToAction("Attendance");
        }

        // POST: /Attendance/Delete
        [HttpPost]
        public IActionResult Delete(string studentId, string date)
        {
            var record = _attendance.FirstOrDefault(a =>
                a.StudentId == studentId &&
                a.Date == date);

            if (record != null)
                _attendance.Remove(record);

            return RedirectToAction("Attendance");
        }
    }
}
