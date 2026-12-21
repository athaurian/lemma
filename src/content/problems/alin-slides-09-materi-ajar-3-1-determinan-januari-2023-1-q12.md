---
id: "alin-slides-09-materi-ajar-3-1-determinan-januari-2023-1-q12"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Determinan (Materi Ajar 3_1, Jan 2023)"
paper_slug: "alin-slides-09-materi-ajar-3-1-determinan-januari-2023-1"
question_number: 12
question_label: "Latihan: kesalahan Aturan Sarrus"
points: null
language: "id"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/09_Materi Ajar 3_1 Determinan Januari 2023 (1).pdf (p. 38)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Latihan

Sebutkan dua jenis kesalahan menghitung determinan dengan membuat 8 garis diagonal (Aturan Sarrus).

Berapa hasil kali elementer matriks berordo 5x5? Jika dengan Aturan Sarrus, berapa hasil kali diagonalnya?

## Hint

Compare $n!$ with the $2n$ diagonals the Sarrus scheme draws, and look back at the $4 \times 4$ example where the diagonal method gave 50 instead of 60.

## Solution

1. The diagonal scheme fails in two ways.

- **Missing products.** The 8-line scheme yields only 8 elementary products, while a $4 \times 4$ matrix has $4! = 24$ and a $5 \times 5$ matrix has 120.
- **Wrong signs.** In the $4 \times 4$ example the product $a_{14}a_{21}a_{32}a_{43}$ was added with a plus sign, but its column permutation $4,1,2,3$ has 3 inversions (odd), so it must be subtracted. The scheme gave 50 while the true determinant is 60.

2. A $5 \times 5$ matrix has $5! = 5 \cdot 4 \cdot 3 \cdot 2 \cdot 1 = 120$ elementary products. The Sarrus scheme draws $2n = 10$ diagonals for $n = 5$, so it captures only 10 products. This is why Sarrus is restricted to $2 \times 2$ and $3 \times 3$ matrices.
