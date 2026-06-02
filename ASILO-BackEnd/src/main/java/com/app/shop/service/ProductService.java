package com.app.shop.service;

import java.util.List;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.data.domain.*;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import com.app.shop.dto.ProductRequest;
import com.app.shop.dto.ProductResponse;
import com.app.shop.entity.Category;
import com.app.shop.entity.Product;
import com.app.shop.repository.CategoryRepository;
import com.app.shop.repository.ProductRepository;
import com.app.shop.specification.ProductSpecification;

@Service
public class ProductService {

    private static final Logger log =
            LoggerFactory.getLogger(ProductService.class);

    private final ProductRepository productRepository;
    private final CategoryRepository categoryRepository;

    public ProductService(ProductRepository productRepository,
                          CategoryRepository categoryRepository) {
        this.productRepository = productRepository;
        this.categoryRepository = categoryRepository;
    }

    public Product addProduct(ProductRequest request) {

        log.info("Adding new product: {}", request.getName());

        Category category = categoryRepository.findById(request.getCategoryId())
                .orElseThrow(() -> {
                    log.error("Category not found with id: {}", request.getCategoryId());
                    return new RuntimeException("Category not found");
                });

        String imageUrl;

	     // 🔥 PRIORITY: FILE UPLOAD
	     if (request.getImage() != null && !request.getImage().isEmpty()) {
	         imageUrl = saveImage(request.getImage());
	     } 
	     // 🔥 FALLBACK: IMAGE URL
	     else {
	         imageUrl = request.getImageUrl();
	     }

        Product product = new Product();
        product.setName(request.getName());
        product.setDescription(request.getDescription());
        product.setPrice(request.getPrice());
        product.setQuantity(request.getQuantity());
        product.setCategory(category);
        product.setImageUrl(imageUrl);

        log.info("Product created successfully: {}", product.getName());

        return productRepository.save(product);
    }

    private String saveImage(MultipartFile file) {
        try {
            if (file == null || file.isEmpty()) return null;

            String uploadDir = "uploads/";
            String fileName = System.currentTimeMillis() + "_" + file.getOriginalFilename();

            java.nio.file.Path path = java.nio.file.Paths.get(uploadDir + fileName);

            java.nio.file.Files.createDirectories(path.getParent());
            java.nio.file.Files.write(path, file.getBytes());

            return "http://localhost:8080/uploads/" + fileName;

        } catch (Exception e) {
            throw new RuntimeException("Image upload failed");
        }
    }

    private Pageable getPageable(int page, int size, String sortBy, String direction) {

        log.info("Creating pageable: page={}, size={}, sortBy={}, direction={}",
                page, size, sortBy, direction);

        Sort sort = "desc".equalsIgnoreCase(direction)
                ? Sort.by(sortBy).descending()
                : Sort.by(sortBy).ascending();

        return PageRequest.of(page, size, sort);
    }

    private ProductResponse mapToDTO(Product p) {

        String categoryName = (p.getCategory() != null)
                ? p.getCategory().getName()
                : "No Category";

        return new ProductResponse(
                p.getId(),
                p.getName(),
                p.getPrice(),
                categoryName,
                p.getDescription(),
                p.getImageUrl(),
                p.getQuantity() 
        );
    }

    public Page<ProductResponse> getProducts(int page, int size, String sortBy, String direction) {

        log.info("Fetching all products");

        Page<Product> productPage =
                productRepository.findAll(getPageable(page, size, sortBy, direction));

        return productPage.map(this::mapToDTO);
    }

    public Page<ProductResponse> searchProducts(String name,
                                                int page, int size,
                                                String sortBy, String direction) {

        log.info("Searching products with name: {}", name);

        Page<Product> productPage =
                productRepository.findByNameContainingIgnoreCase(
                        name, getPageable(page, size, sortBy, direction));

        return productPage.map(this::mapToDTO);
    }

    public Page<ProductResponse> filterByPrice(double min, double max,
                                               int page, int size,
                                               String sortBy, String direction) {

        log.info("Filtering products with price range: {} - {}", min, max);

        Page<Product> productPage =
                productRepository.findByPriceBetween(
                        min, max, getPageable(page, size, sortBy, direction));

        return productPage.map(this::mapToDTO);
    }

    public Page<ProductResponse> searchAndFilter(String name,
                                                 double min, double max,
                                                 int page, int size,
                                                 String sortBy, String direction) {

        log.info("Search + Filter: name={}, price range={} - {}", name, min, max);

        Page<Product> productPage =
                productRepository.findByNameContainingIgnoreCaseAndPriceBetween(
                        name, min, max, getPageable(page, size, sortBy, direction));

        return productPage.map(this::mapToDTO);
    }

    public Page<ProductResponse> getProductsByCategory(Long categoryId,
                                                       int page, int size,
                                                       String sortBy, String direction) {

        log.info("Fetching products by categoryId: {}", categoryId);

        Page<Product> productPage =
                productRepository.findByCategoryId(
                        categoryId, getPageable(page, size, sortBy, direction));

        return productPage.map(this::mapToDTO);
    }

    public ProductResponse getProductById(Long id) {

        log.info("Fetching product by id={}", id);

        Product product = productRepository.findById(id)
                .orElseThrow(() -> {
                    log.error("Product not found with id={}", id);
                    return new RuntimeException("Product not found");
                });

        return mapToDTO(product);
    }

    public List<ProductResponse> getRecommendedProducts() {

        log.info("Fetching recommended products (valid images only)");

        Pageable pageable = PageRequest.of(
                0,
                8,
                Sort.by(Sort.Direction.DESC, "id")
        );

        List<ProductResponse> products = productRepository
                .findByImageUrlIsNotNullAndImageUrlNot(pageable, "") // ✅ FIX
                .getContent()
                .stream()
                .map(this::mapToDTO)
                .toList();

        log.info("Recommended products fetched successfully. Count={}", products.size());

        return products;
    }
    
    public Page<ProductResponse> getFilteredProducts(
            String search,
            Long categoryId,
            Double minPrice,
            Double maxPrice,
            int page,
            int size,
            String sortBy,
            String direction
    ) {

        log.info("Applying filters: search={}, category={}, price={} - {}",
                search, categoryId, minPrice, maxPrice);

        Specification<Product> spec = Specification.where(null);

        spec = spec.and(ProductSpecification.hasName(search));
        spec = spec.and(ProductSpecification.hasCategory(categoryId));
        spec = spec.and(ProductSpecification.hasPriceBetween(minPrice, maxPrice));

        Page<Product> productPage =
                productRepository.findAll(spec, getPageable(page, size, sortBy, direction));

        return productPage.map(this::mapToDTO);
    }
    
    
    public Product updateProduct(Long id, ProductRequest request) {

        log.info("Updating product id={}", id);

        Product product = productRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Product not found"));

        Category category = categoryRepository.findById(request.getCategoryId())
                .orElseThrow(() -> new RuntimeException("Category not found"));

        product.setName(request.getName());
        product.setDescription(request.getDescription());
        product.setPrice(request.getPrice());
        product.setQuantity(request.getQuantity());
        product.setCategory(category);

        // 🔥 IMAGE LOGIC
        if (request.getImage() != null && !request.getImage().isEmpty()) {
            product.setImageUrl(saveImage(request.getImage()));
        } else if (request.getImageUrl() != null && !request.getImageUrl().isEmpty()) {
            product.setImageUrl(request.getImageUrl());
        }

        log.info("Product updated successfully");

        return productRepository.save(product);
    }
    
    
    public void deleteProduct(Long id) {

        log.info("Deleting product id={}", id);

        Product product = productRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Product not found"));

        productRepository.delete(product);

        log.info("Product deleted successfully");
    }
    
    public long getTotalProducts() {
        return productRepository.count();
    }

    public long getLowStockProducts() {
        return productRepository.findAll()
                .stream()
                .filter(p -> p.getQuantity() > 0 && p.getQuantity() <= 5)
                .count();
    }

    public long getOutOfStockProducts() {
        return productRepository.findAll()
                .stream()
                .filter(p -> p.getQuantity() == 0)
                .count();
    }
}
