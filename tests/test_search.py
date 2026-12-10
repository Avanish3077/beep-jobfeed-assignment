
from jobfeed.feed import load, search, is_fresher

jobs = load()


def test_city_filter():
    results = search(jobs, city="Pune")
    assert results
    assert all(j["city"] == "Pune" for j in results)


def test_role_filter():
    results = search(jobs, role_contains="analyst")
    assert results
    assert all("analyst" in j["title"].lower() for j in results)


def test_city_alias():
    assert search(jobs, city="Bangalore") == search(
        jobs, city="Bengaluru"
    )


def test_fresher_filter():
    results = search(jobs)
    assert results
    assert all(is_fresher(j) for j in results)


def test_no_results():
    assert search(jobs, city="abcdef") == []


def test_newest_first():
    results = search(jobs)
    dates = [j["posted_on"] for j in results]
    assert dates == sorted(dates, reverse=True)


def test_all_experience_levels():
    results = search(jobs, fresher_only=False)
    assert len(results) > len(search(jobs))
