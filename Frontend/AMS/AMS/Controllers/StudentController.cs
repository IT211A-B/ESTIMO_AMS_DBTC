using AMS.Models;
using Microsoft.AspNetCore.Mvc;
namespace AMS.Controllers
{
    public class StudentController : Controller
    {
        /* In-memory student list — replace with DbContext in production */
        private static readonly List<StudentModels> _students = new();

        // GET: /Student
        [HttpGet]
        public IActionResult Student()
        {
            return View("Student", _students);
        }

        // POST: /Student/Add
        [HttpPost]
        public IActionResult Add(StudentModels model)
        {
            if (!ModelState.IsValid)
                return View("Student", _students);

            _students.Add(model);
            return RedirectToAction("Student");
        }

        // POST: /Student/Edit
        [HttpPost]
        public IActionResult Edit(StudentModels model)
        {
            if (!ModelState.IsValid)
                return View("Student", _students);

            var existing = _students.FirstOrDefault(s =>
                s.StudentId == model.StudentId);

            if (existing != null)
            {
                existing.Surname = model.Surname;
                existing.Firstname = model.Firstname;
                existing.Middlename = model.Middlename;
                existing.Course = model.Course;
                existing.YearLevel = model.YearLevel;
            }

            return RedirectToAction("Student");
        }

        // POST: /Student/Delete
        [HttpPost]
        public IActionResult Delete(string studentId)
        {
            var student = _students.FirstOrDefault(s =>
                s.StudentId == studentId);

            if (student != null)
                _students.Remove(student);

            return RedirectToAction("Student");
        }
        // GET: /Student
        [HttpGet]
        public IActionResult StudentControllerStudent()
        {
            // Returns the list view with the list model
            return View("Student", _students);
        }

        // GET: /Student/Create
        [HttpGet]
        public IActionResult Create()
        {
            // Returns the form view with a single empty student model
            return View(new StudentModels());
        }

        // POST: /Student/Add
        [HttpPost]
        public IActionResult StudentControllerAdd(StudentModels model)
        {
            if (!ModelState.IsValid)
                return View("Create", model); // If invalid, return to the form with errors

            _students.Add(model);
            return RedirectToAction("Student"); // If successful, redirect back to the list
        }

    }
}
