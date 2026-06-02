package com.app.shop.specification;

import org.springframework.data.jpa.domain.Specification;
import com.app.shop.entity.Product;

public class ProductSpecification {

    public static Specification<Product> hasName(String name) {
        return (root, query, cb) -> {
            if (name == null || name.isEmpty()) return null;
            return cb.like(cb.lower(root.get("name")), "%" + name.toLowerCase() + "%");
        };
    }

    public static Specification<Product> hasCategory(Long categoryId) {
        return (root, query, cb) -> {
            if (categoryId == null) return null;
            return cb.equal(root.get("category").get("id"), categoryId);
        };
    }

    public static Specification<Product> hasPriceBetween(Double min, Double max) {
        return (root, query, cb) -> {
            if (min == null && max == null) return null;

            if (min != null && max != null)
                return cb.between(root.get("price"), min, max);

            if (min != null)
                return cb.greaterThanOrEqualTo(root.get("price"), min);

            return cb.lessThanOrEqualTo(root.get("price"), max);
        };
    }
}