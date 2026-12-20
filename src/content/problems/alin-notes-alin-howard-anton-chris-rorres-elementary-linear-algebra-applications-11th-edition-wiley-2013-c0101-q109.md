---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q109"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 2.1 (Determinants by Cofactor Expansion)"
paper_slug: "alin-anton-11e-es21"
question_number: 37
question_label: "37"
language: "en"
topics:
  - "determinants"
difficulty: 1
question_format: "open"
verification: "rubric-verified"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 126)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 748, Answers to Exercises)"
has_diagram: false
---

## Problem

What can you say about an $n$th-order determinant all of whose entries are $1$? Explain.

## Hint

Consider the cases $n = 1$ and $n \ge 2$ separately.

## Solution

For $n = 1$ the determinant is the single entry $1$.

For $n \ge 2$ every row of the matrix is the same row of ones. Subtracting the first row from each other row produces $n-1$ zero rows, and since that row operation leaves the determinant unchanged,

$$\det = 0.$$

So the determinant equals $1$ when $n = 1$ and equals $0$ for every $n \ge 2$.

## Rubric Notes

Official answer (Answers to Exercises, p. 748): 37. If $n = 1$ then the determinant is $1$. If $n \ge 2$ then the determinant is $0$.
