using Microsoft.AspNetCore.Mvc;
using AMS.Models;

namespace AMS.Controllers
{
    public class TeachersController : Controller
    {
        /* In-memory teachers list — replace with DbContext in production */
        private static readonly List<TeachersModels> _teachers = new();

        // GET: /Teachers
        [HttpGet]
        public IActionResult Teachers()
        {
            return View("Teachers", _teachers);
        }

        // POST: /Teachers/Add
        [HttpPost]
        public IActionResult Add(TeachersModels model)
        {
            if (!ModelState.IsValid)
                return View("Teachers", _teachers);

            _teachers.Add(model);
            return RedirectToAction("Teachers");
        }

        // POST: /Teachers/Edit
        [HttpPost]
        public IActionResult Edit(TeachersModels model)
        {
            if (!ModelState.IsValid)
                return View("Teachers", _teachers);

            var existing = _teachers.FirstOrDefault(t =>
                t.TeacherId == model.TeacherId);

            if (existing != null)
            {
                existing.Fullname = model.Fullname;
                existing.Email = model.Email;
                existing.Course = model.Course;
            }

            return RedirectToAction("Teachers");
        }

        // POST: /Teachers/Delete
        [HttpPost]
        public IActionResult Delete(string teacherId)
        {
            var teacher = _teachers.FirstOrDefault(t =>
                t.TeacherId == teacherId);

            if (teacher != null)
                _teachers.Remove(teacher);

            return RedirectToAction("Teachers");
        }
    }
}
