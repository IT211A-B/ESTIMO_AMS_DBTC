var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
builder.Services.AddControllersWithViews();

var app = builder.Build();

// Configure the HTTP request pipeline.
if (!app.Environment.IsDevelopment())
{
    app.UseExceptionHandler("/Home/Error");
    // The default HSTS value is 30 days. You may want to change this for production scenarios, see https://aka.ms/aspnetcore-hsts.
    app.UseHsts();
}

app.UseHttpsRedirection();
app.UseStaticFiles();

app.UseRouting();

app.UseAuthorization();

app.MapControllerRoute(
    name: "Login",
    pattern: "{controller=Login}/{action=Login}/{id?}");
app.MapControllerRoute(
    name: "Student",
    pattern: "{controller=Student}/{action=Student}/{id?}");
app.MapControllerRoute(
    name: "Teachers",
    pattern: "{controller=Teachers}/{action=Teachers}/{id?}"
);
app.MapControllerRoute(
    name: "Courses",
    pattern: "{controller=Courses}/{action=Courses}/{id?}"
);
app.MapControllerRoute(
    name: "Attendance",
    pattern: "{controller=Attendance}/{action=Attendance}/{id?}"
);
app.Run();
