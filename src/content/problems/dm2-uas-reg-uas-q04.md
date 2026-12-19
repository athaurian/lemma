---
id: "dm2-uas-reg-uas-q04"
course: "dm2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "uas"
assessment_title: "UAS Matematika Diskret 2 (2022/2023)"
paper_slug: "dm2-uas-2022"
question_number: 4
question_label: "4"
points: 10
language: "id"
topics:
  - "graphs"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: "Pada graf $K_n$, maximal matching pasti merupakan maximum matching dan perfect matching."
  - key: "b"
    text: "Panjang maksimal lintasan sederhana yang dimiliki graf $K_n$ adalah $n$."
  - key: "c"
    text: "$K_n$ dengan $n$ ganjil pasti memiliki lintasan euler."
  - key: "d"
    text: "$K_n$ bukanlah graf bipartite."
correct_choice:
  - "a"
  - "b"
verification: "rubric-verified"
source_files:
  - "previous-years/ik-22/semester-2/Matematika Diskrit 2/[Reg] UAS.pdf (p. 5)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "SCeLE quiz attempt review (graded submission export): Question 4, Mark 10.00 out of 10.00 (Correct)."
  - "Multiple-select over one statement list. The official key lists statements a and b as the ones that are not accurate."
  - "Academic year and term come from the course breadcrumb (REG - Genap 2022/2023)."
---

## Problem

Jika $K_n$ menyatakan complete graph atau graf lengkap dengan $n \ge 3$ buah vertex, pilih semua pernyataan yang tidak tepat mengenai $K_n$.

- Pada graf $K_n$, maximal matching pasti merupakan maximum matching dan perfect matching.
- Panjang maksimal lintasan sederhana yang dimiliki graf $K_n$ adalah $n$.
- $K_n$ dengan $n$ ganjil pasti memiliki lintasan euler.
- $K_n$ bukanlah graf bipartite.

## Hint

Test each claim on both parities of $n$: $K_n$ is $(n-1)$-regular, degrees flip between even and odd, and a perfect matching requires an even number of vertices.

## Solution

Recall that $K_n$ is complete and $(n-1)$-regular on $n$ vertices.

- **Statement a:** a maximal matching of $K_n$ is always maximum, because two unmatched vertices could otherwise be joined. It is perfect only when $n$ is even, since a perfect matching requires an even number of vertices. The claim as written is not accurate.
- **Statement b:** the longest simple path in $K_n$ visits every vertex, so it has $n-1$ edges, not $n$. Not accurate.
- **Statement c:** for odd $n$, every vertex has even degree $n-1$, so $K_n$ is Eulerian and has an Euler circuit, which means it also has an Euler path. Accurate.
- **Statement d:** for $n \ge 3$, $K_n$ contains a triangle, so it is not bipartite. Accurate.

The statements that are not accurate are a and b.

## Rubric Notes

Point weight printed in the source: Question 4, Mark 10.00 out of 10.00 (Correct).

Official correct answers (verbatim from the review):

- Pada graf $K_n$, maximal matching pasti merupakan maximum matching dan perfect matching.
- Panjang maksimal lintasan sederhana yang dimiliki graf $K_n$ adalah $n$.

All four statements were re-checked: a is false for odd $n$, b is off by one, and c and d are true.
