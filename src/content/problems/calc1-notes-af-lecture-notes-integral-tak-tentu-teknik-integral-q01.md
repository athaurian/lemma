---
id: "calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral-q01"
course: "calc1"
academic_year: "2026/2027"
term: "Odd"
assessment_type: "notes"
assessment_title: "Notes Calculus 1 - af_lecture_notes_integral_tak_tentu_teknik_integral"
paper_slug: "calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral"
question_number: 1
question_label: "Contoh (p. 3)"
points: null
language: "id"
topics:
  - "indefinite-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral-q01.py"
source_files:
  - "calc_01/refs/af_lecture_notes_integral_tak_tentu_teknik_integral.pdf (p. 3)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

$$\int dx = ?$$
$$\int df(x) = ?$$

## Hint

The first integrand is the constant $1$. For the second, expand the differential $df(x)$.

## Solution

**(a)** The integrand is the constant $1$, so

$$\int dx = \int 1\,dx = \boxed{x + C}.$$

**(b)** By definition $df(x) = f'(x)\,dx$. The integrand is an exact differential, so the integral simply returns the function it came from:

$$\int df(x) = \boxed{f(x) + C}.$$

Both answers are checked by differentiating, since $\dfrac{d}{dx}(x) = 1$ and $\dfrac{d}{dx}(f(x)) = f'(x)$.
