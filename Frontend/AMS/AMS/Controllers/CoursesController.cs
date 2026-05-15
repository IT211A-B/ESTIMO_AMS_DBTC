using Microsoft.AspNetCore.Mvc;
using AMS.Models;
namespace AMS.Controllers
{
    public class CoursesController : Controller
    {
        /* In-memory courses list — replace with DbContext in production */
        private static readonly List<CoursesModels> _courses = new()
        {
            new CoursesModels
            {
                CourseCode = "IT-201A",
                Course     = "WEB DEVELOPMENT",
                Teacher    = "Mr. Alvin John & Ms. Chiara Canque",
                Day        = "Saturday",
                Time       = "8:00am - 12:00pm"
            },
            new CoursesModels
            {
                CourseCode = "GEC-210A",
                Course     = "READINGS OF THE PHILIPPINE HISTORY",
                Teacher    = "Ms. Marie",
                Day        = "Tuesday & Thursday",
                Time       = "2:00pm - 3:30pm"
            },
            new CoursesModels
            {
                CourseCode = "IT-210A",
                Course     = "INFORMATION MANAGEMENT",
                Teacher    = "Ms. Joan",
                Day        = "Tuesday & Thursday",
                Time       = "4:00pm - 6:30pm"
            }
        };
        // GET: /Courses
        [HttpGet]
        public IActionResult Courses()
        {
            return View("Courses", _courses);
        }

        // POST: /Courses/Add
        [HttpPost]
        public IActionResult Add(CoursesModels model)
        {
            if (!ModelState.IsValid)
                return View("Courses", _courses);

            model.CourseCode = "";
            _courses.Add(model);
            return RedirectToAction("Courses");
        }

        // POST: /Courses/Edit
        [HttpPost]
        public IActionResult Edit(CoursesModels model)
        {
            if (!ModelState.IsValid)
                return View("Courses", _courses);

            var existing = _courses.FirstOrDefault(c =>
                c.CourseCode == model.CourseCode);

            if (existing != null)
            {
                existing.Course = model.Course;
                existing.Teacher = model.Teacher;
                existing.Day = model.Day;
                existing.Time = model.Time;
            }

            return RedirectToAction("Courses");
        }

        // POST: /Courses/Delete
        [HttpPost]
        public IActionResult Delete(string courseCode)
        {
            var course = _courses.FirstOrDefault(c =>
                c.CourseCode == courseCode);

            if (course != null)
                _courses.Remove(course);

            return RedirectToAction("Courses");
        }
    }
 }
           