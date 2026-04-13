from app.utils.pagination import clamp_page, total_pages


def test_total_pages() -> None:
    assert total_pages(total=0, page_size=20) == 0
    assert total_pages(total=1, page_size=20) == 1
    assert total_pages(total=21, page_size=20) == 2


def test_clamp_page() -> None:
    assert clamp_page(0, minimum=1) == 1
    assert clamp_page(3, minimum=1) == 3
