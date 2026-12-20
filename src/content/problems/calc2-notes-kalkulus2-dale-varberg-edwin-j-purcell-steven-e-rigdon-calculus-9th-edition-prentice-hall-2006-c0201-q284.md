---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q284"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.1 - Introduction to Area"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 32
question_label: "4.1 Exercise 32"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 231)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Use the diagrams in Figure 12 to establish Formulas 1 and 3.

## Hint

Count cells in the staircase and cubes in the stacked layers.

## Solution

**Formula 1.** The left diagram shows a staircase of $1 + 2 + \cdots + n$ cells inside an $n \times (n+1)$ rectangle. Two copies of the staircase fill the rectangle exactly, so
$$2(1 + 2 + \cdots + n) = n(n+1) \quad\Longrightarrow\quad \sum_{i=1}^n i = \frac{n(n+1)}{2}.$$

**Formula 3.** The right diagram shows layers of cubes: the $k$-th layer has $k^2$ cubes, so the total is $\sum_{k=1}^n k^2$... arranged so that the solid $1^3 + 2^3 + \cdots + n^3$ fills a square prism of side $\frac{n(n+1)}{2}$ when the layers are stacked appropriately. Equivalently, since $k^3 = k\cdot k^2$, the stacked block with base $k \times k$ and height $k$ fills a cube arrangement whose total volume is the square of the staircase count:
$$\sum_{k=1}^n k^3 = (1 + 2 + \cdots + n)^2 = \left[\frac{n(n+1)}{2}\right]^2.$$
