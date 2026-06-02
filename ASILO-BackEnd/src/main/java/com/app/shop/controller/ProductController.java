package com.app.shop.controller;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.data.domain.Page;
import org.springframework.web.bind.annotation.*;

import com.app.shop.dto.ApiResponse;
import com.app.shop.dto.ProductRequest;
import com.app.shop.dto.ProductResponse;
import com.app.shop.entity.Product;
import com.app.shop.service.ProductService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/products")
public class ProductController {

    private static final Logger log =
            LoggerFactory.getLogger(ProductController.class);

    private final ProductService productService;

    public ProductController(ProductService productService) {
        this.productService = productService;
    }

    // ✅ ADD PRODUCT
    @PostMapping(consumes = "multipart/form-data")
    public ApiResponse<Product> addProduct(
            @ModelAttribute @Valid ProductRequest request
    ) {

        log.info("API HIT: Add Product - name={}", request.getName());

        Product product = productService.addProduct(request);

        log.info("API SUCCESS: Product added - id={}", product.getId());

        return new ApiResponse<>(
                "success",
                "Product added successfully",
                product
        );
    }

    // ✅ GET PRODUCTS
    @GetMapping
    public ApiResponse<Page<ProductResponse>> getProducts(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "12") int size,
            @RequestParam(defaultValue = "id") String sortBy,
            @RequestParam(defaultValue = "asc") String direction,

            @RequestParam(required = false) String search,
            @RequestParam(required = false) Long category,
            @RequestParam(required = false) Double minPrice,
            @RequestParam(required = false) Double maxPrice
    ) {

        log.info("API HIT: Get Products with filters - search={}, category={}, price={} - {}",
                search, category, minPrice, maxPrice);

        Page<ProductResponse> products =
                productService.getFilteredProducts(
                        search, category, minPrice, maxPrice,
                        page, size, sortBy, direction
                );

        return new ApiResponse<>(
                "success",
                "Products fetched successfully",
                products
        );
    }

    // ✅ SEARCH
    @GetMapping("/search")
    public ApiResponse<Page<ProductResponse>> searchProduct(
            @RequestParam String name,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "5") int size,
            @RequestParam(defaultValue = "id") String sortBy,
            @RequestParam(defaultValue = "asc") String direction
    ) {

        log.info("API HIT: Search Products - name={}, page={}, size={}",
                name, page, size);

        Page<ProductResponse> products =
                productService.searchProducts(name, page, size, sortBy, direction);

        log.info("API SUCCESS: Search completed");

        return new ApiResponse<>(
                "success",
                "Products fetched successfully",
                products
        );
    }

    // ✅ FILTER
    @GetMapping("/filter")
    public ApiResponse<Page<ProductResponse>> findByPrice(
            @RequestParam double minPrice,
            @RequestParam double maxPrice,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "5") int size,
            @RequestParam(defaultValue = "price") String sortBy,
            @RequestParam(defaultValue = "asc") String direction
    ) {

        log.info("API HIT: Filter Products - minPrice={}, maxPrice={}",
                minPrice, maxPrice);

        Page<ProductResponse> products =
                productService.filterByPrice(minPrice, maxPrice, page, size, sortBy, direction);

        log.info("API SUCCESS: Filter completed");

        return new ApiResponse<>(
                "success",
                "Products filtered successfully",
                products
        );
    }

    // ✅ SEARCH + FILTER
    @GetMapping("/search-filter")
    public ApiResponse<Page<ProductResponse>> searchAndFilter(
            @RequestParam String name,
            @RequestParam double minPrice,
            @RequestParam double maxPrice,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "5") int size,
            @RequestParam(defaultValue = "price") String sortBy,
            @RequestParam(defaultValue = "asc") String direction
    ) {

        log.info("API HIT: Search + Filter - name={}, minPrice={}, maxPrice={}",
                name, minPrice, maxPrice);

        Page<ProductResponse> products =
                productService.searchAndFilter(name, minPrice, maxPrice, page, size, sortBy, direction);

        log.info("API SUCCESS: Search + Filter completed");

        return new ApiResponse<>(
                "success",
                "Products fetched successfully",
                products
        );
    }

    // ✅ CATEGORY
    @GetMapping("/category/{id}")
    public ApiResponse<Page<ProductResponse>> getProductsByCategory(
            @PathVariable Long id,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "5") int size,
            @RequestParam(defaultValue = "price") String sortBy,
            @RequestParam(defaultValue = "asc") String direction
    ) {

        log.info("API HIT: Get Products by Category - categoryId={}", id);

        Page<ProductResponse> products =
                productService.getProductsByCategory(id, page, size, sortBy, direction);

        log.info("API SUCCESS: Products fetched by category");

        return new ApiResponse<>(
                "success",
                "Products fetched by category",
                products
        );
    }
    
 // ✅ GET PRODUCT BY ID (ADD THIS)
    @GetMapping("/{id}")
    public ApiResponse<ProductResponse> getProductById(@PathVariable Long id) {

        ProductResponse product = productService.getProductById(id);

        return new ApiResponse<>(
                "success",
                "Product fetched successfully",
                product
        );
    }
    
    @GetMapping("/recommended")
    public ApiResponse<List<ProductResponse>> getRecommendedProducts() {

        List<ProductResponse> products = productService.getRecommendedProducts();

        return new ApiResponse<>(
                "success",
                "Recommended products fetched",
                products
        );
    }
    
    
    // updateProduct details
    @PutMapping("/{id}")
    public ApiResponse<Product> updateProduct(
            @PathVariable Long id,
            @ModelAttribute ProductRequest request
    ) {
        Product updated = productService.updateProduct(id, request);

        return new ApiResponse<>(
                "success",
                "Product updated successfully",
                updated
        );
    }
    
    
    //Delete Product
    @DeleteMapping("/{id}")
    public ApiResponse<String> deleteProduct(@PathVariable Long id) {

        productService.deleteProduct(id); // ✅ correct

        return new ApiResponse<>(
                "success",
                "Product deleted successfully",
                null
        );
    }
    
    @GetMapping("/admin/analytics")
    public ApiResponse<Map<String, Long>> getAnalytics() {

        Map<String, Long> data = new HashMap<>();
        data.put("totalProducts", productService.getTotalProducts());
        data.put("lowStock", productService.getLowStockProducts());
        data.put("outOfStock", productService.getOutOfStockProducts());

        return new ApiResponse<>("success", "Analytics fetched", data);
    }
    
    

}