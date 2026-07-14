using InventoryApi.Models;
using Microsoft.AspNetCore.Mvc;

namespace InventoryApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ProductsController : ControllerBase
{
    private static readonly List<Product> Products =
    [
        new Product { Id = 1, Name = "Keyboard", Category = "Accessories", Price = 850, Stock = 12 },
        new Product { Id = 2, Name = "Mouse", Category = "Accessories", Price = 450, Stock = 3 },
        new Product { Id = 3, Name = "Monitor", Category = "Electronics", Price = 6500, Stock = 0 },
        new Product {Id = 4, Name = "USB-C Cable", Category = "Accessories", Price = 250, Stock = 20 }
    ];

    [HttpGet]
    public ActionResult<List<Product>> GetProducts()
    {
        return Ok(Products);
    }
}