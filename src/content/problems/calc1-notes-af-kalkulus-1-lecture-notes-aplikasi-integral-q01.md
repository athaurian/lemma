---
id: "calc1-notes-af-kalkulus-1-lecture-notes-aplikasi-integral-q01"
course: "calc1"
academic_year: "2026/2027"
term: "Odd"
assessment_type: "notes"
assessment_title: "Notes Calculus 1 - Aplikasi Integral"
paper_slug: "calc1-notes-af-kalkulus-1-aplikasi-integral"
question_number: 1
question_label: "Example 1"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-af-kalkulus-1-lecture-notes-aplikasi-integral-q01.py"
source_files:
  - "calc_01/refs/af_kalkulus_1_lecture_notes_aplikasi_integral.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The title page prints \"Semester Ganjil 2026/2027\", so academic_year is 2026/2027 and term is Odd."
  - "The functions and the question come from the text layer and were corroborated by OCR of the embedded figure image."
references:
  - kind: figure
    label: Figure 6.14
    source: calc_01/refs/af_kalkulus_1_lecture_notes_aplikasi_integral.pdf
    page: 2

---

## Problem

EXAMPLE 1 Area between curves. Find the area of the region bounded by the graphs of $f(x) = 5 - x^2$ and $g(x) = x^2 - 3$ (Figure 6.14).

What is the area of the region between $f$ and $g$ from $[-2, 4]$?

## Hint

The curves cross where $5 - x^2 = x^2 - 3$. Split the interval at the crossing and integrate upper minus lower on each piece.

## Solution

The curves meet when

$$5 - x^2 = x^2 - 3 \iff 8 = 2x^2 \iff x = \pm 2.$$

On $[-2, 2]$ the function $f$ is above $g$, and on $[2, 4]$ the order reverses.

$$A = \int_{-2}^{2} \left[(5 - x^2) - (x^2 - 3)\right]\,dx + \int_{2}^{4} \left[(x^2 - 3) - (5 - x^2)\right]\,dx.$$

The first integral is

$$\int_{-2}^{2} (8 - 2x^2)\,dx = \left[8x - \frac{2x^3}{3}\right]_{-2}^{2} = \left(16 - \frac{16}{3}\right) - \left(-16 + \frac{16}{3}\right) = \frac{64}{3}.$$

The second integral is

$$\int_{2}^{4} (2x^2 - 8)\,dx = \left[\frac{2x^3}{3} - 8x\right]_{2}^{4} = \left(\frac{128}{3} - 32\right) - \left(\frac{16}{3} - 16\right) = \frac{64}{3}.$$

$$A = \frac{64}{3} + \frac{64}{3} = \boxed{\frac{128}{3}}$$

square units.
