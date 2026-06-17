using Microsoft.AspNetCore.Mvc;
using TaskManagerApi.Data;
using TaskManagerApi.Models;

namespace TaskManagerApi.Controllers;

[ApiController]
[Route("api/tasks")]
public class TasksController : ControllerBase
{
    private readonly AppDbContext _context;

    public TasksController(AppDbContext context)
    {
        _context = context;
    }

    [HttpGet]
    public IActionResult GetAll()
    {
        return Ok(_context.Tasks.ToList());
    }

    [HttpPost]
    public IActionResult Create([FromBody] TaskItem task)
    {
        _context.Tasks.Add(task);
        _context.SaveChanges();

        return Ok(task);
    }
}