using Microsoft.AspNetCore.Mvc;
using AMS.Models;
namespace AMS.Controllers
  
{
    public class LoginController : Controller
    {
        public IActionResult Login()
        {
            return View();
        }
    }
}
public class LoginController : Controller
{
    /* SAMPLE USERS — mirrors the JS users array */
    private static readonly List<LoginModels> _users = new()
        {
            new LoginModels { Username = "makapasar_ra_lagi_ko123", Password = "please123" }
        };

    // GET: /Login
    [HttpGet]
    public IActionResult Index()
    {
        if (HttpContext.Session.GetString("Username") != null)
            return RedirectToAction("Index", "Students");

        return View("Login", new LoginModels());
    }

    // POST: /Login
    [HttpPost]
    [ValidateAntiForgeryToken]
    public IActionResult Index(LoginModels model)
    {
        if (!ModelState.IsValid)
            return View("Login", model);

        var validUser = _users.FirstOrDefault(u =>
            u.Username == model.Username &&
            u.Password == model.Password);

        if (validUser != null)
        {
            HttpContext.Session.SetString("Username", validUser.Username);
            return RedirectToAction("Index", "Students");
        }

        ViewBag.ErrorText = "Invalid Username or Password";
        return View("Login", model);
    }
}

