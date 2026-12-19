---
id: dm2-slides-04-graf-part-1-q04
course: dm2
academic_year: Unknown
term: Unknown
assessment_type: slides
assessment_title: Slides Discrete Mathematics 2 - Graf (Part 1)
paper_slug: dm2-slides-04-graf-part-1
question_number: 4
question_label: Contoh
points: null
language: id
topics:
- graphs
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/dm2-slides-04-graf-part-1-q04.py
source_files:
- previous-years/ik-22/semester-2/Matematika Diskrit 2/04 - Graf (Part 1).pdf (p. 20)
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
- Lecture slide worked example. The deck prints no academic year, term, or point weights.
duplicate_of: null
also_appeared_in:
- dm2-slides-04-graf-part-1-260429-q04
---

## Problem

Berapakah jumlah sisi pada sebuah graf lengkap dengan $n$ buah vertex?

## Hint

Count the edges leaving each vertex, then correct for double counting.

## Solution

In a complete graph $K_n$ every vertex is joined to each of the other $n - 1$ vertices. Counting edge endpoints vertex by vertex gives $n(n - 1)$ endpoints. Every edge has exactly two endpoints, so it was counted twice, and the number of edges is

$$\frac{n(n-1)}{2} = \binom{n}{2}.$$

For $n = 1$ this is $0$, which matches $K_1$ having no edges.