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

    [HttpGet("{id}")]
    public IActionResult GetById(int id)
    {
        var task = _context.Tasks.Find(id);
        if (task == null) return NotFound();
        return Ok(task);
    }

    [HttpPost]
    public IActionResult Create([FromBody] TaskItem task)
    {
        _context.Tasks.Add(task);
        _context.SaveChanges();
        return Ok(task);
    }

    [HttpPut("{id}")]
    public IActionResult Update(int id, [FromBody] TaskItem updated)
    {
        var task = _context.Tasks.Find(id);
        if (task == null) return NotFound();

        task.Title = updated.Title;
        task.Description = updated.Description;
        task.Priority = updated.Priority;
        task.Deadline = updated.Deadline;
        task.TerminDay = updated.TerminDay;
        task.Category = updated.Category;
        task.Status = updated.Status;

        _context.SaveChanges();
        return Ok(task);
    }



    [HttpPatch("{id}/status")]
    public IActionResult ChangeStatus(int id, [FromBody] StatusUpdateDto dto)
    {
        var task = _context.Tasks.Find(id);
        if (task == null) return NotFound();

        task.Status = dto.Status;
        _context.SaveChanges();
        return Ok(task);
    }


    [HttpDelete("{id}")]
    public IActionResult Delete(int id)
    {
        var task = _context.Tasks.Find(id);
        if (task == null) return NotFound();

        _context.Tasks.Remove(task);
        _context.SaveChanges();
        return NoContent();
    }
}

public class StatusUpdateDto
{
    public string Status { get; set; } = "";
}
