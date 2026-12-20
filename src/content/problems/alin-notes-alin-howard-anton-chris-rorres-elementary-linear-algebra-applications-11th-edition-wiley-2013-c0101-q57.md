---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q57"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Chapter 1 Supplementary Exercises"
paper_slug: "alin-anton-11e-ch1sup"
question_number: 14
question_label: "14"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 116)"
rubric_files: []
has_diagram: false
---

## Problem

Let $A$ be a square matrix.

(a) Show that $(I - A)^{-1} = I + A + A^2 + A^3$ if $A^4 = 0$.

(b) Show that $(I - A)^{-1} = I + A + A^2 + \cdots + A^n$ if $A^{n+1} = 0$.

## Hint

Multiply $I + A + A^2 + \cdots + A^n$ by $I - A$. The product telescopes to $I - A^{n+1}$.

## Solution

(a) By distributivity,

$$(I - A)(I + A + A^2 + A^3) = I + A + A^2 + A^3 - A - A^2 - A^3 - A^4 = I - A^4.$$

The same computation in the other order gives $(I + A + A^2 + A^3)(I - A) = I - A^4$. If $A^4 = 0$, both products equal $I$, so $I - A$ is invertible and its inverse is $I + A + A^2 + A^3$.

(b) In the same way, the powers telescope:

$$(I - A)(I + A + A^2 + \cdots + A^n) = I - A^{n+1} = (I + A + A^2 + \cdots + A^n)(I - A).$$

If $A^{n+1} = 0$, both products equal $I$, hence $(I - A)$ is invertible with inverse $I + A + A^2 + \cdots + A^n$.
