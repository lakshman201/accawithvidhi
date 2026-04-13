def total_pages(*, total: int, page_size: int) -> int:
    if page_size <= 0:
        return 0
    return max((total + page_size - 1) // page_size, 0)


def clamp_page(page: int, *, minimum: int = 1) -> int:
    return max(page, minimum)
