package com.logesh.billingsoftware.service;

import com.logesh.billingsoftware.dto.CategoryRequest;
import com.logesh.billingsoftware.dto.CategoryResponse;

import java.util.List;

public interface CategoryService {
    CategoryResponse add(CategoryRequest request);

    List<CategoryResponse> read();

    void delete(String categoryId);

}
