---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q19"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.3, Exercise Set 1.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es13"
question_number: 26
question_label: "26"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q19.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 51 / book p. 37)"
rubric_files: []
has_diagram: false
---

## Problem

In each part, find a $6\times6$ matrix $[a_{ij}]$ that satisfies the stated condition. Make your answers as general as possible by using letters rather than specific numbers for the nonzero entries.

(a) $a_{ij}=0$ if $i\neq j$
(b) $a_{ij}=0$ if $i>j$
(c) $a_{ij}=0$ if $i<j$
(d) $a_{ij}=0$ if $|i-j|>1$

## Hint

Each condition says which entries are forced to be zero, so fill every remaining entry with a distinct letter.

## Solution

(a) A diagonal matrix:
$$\begin{bmatrix}a&0&0&0&0&0\\0&b&0&0&0&0\\0&0&c&0&0&0\\0&0&0&d&0&0\\0&0&0&0&e&0\\0&0&0&0&0&f\end{bmatrix}$$

(b) An upper triangular matrix:
$$\begin{bmatrix}a&b&c&d&e&f\\0&g&h&i&j&k\\0&0&l&m&n&o\\0&0&0&p&q&r\\0&0&0&0&s&t\\0&0&0&0&0&u\end{bmatrix}$$

(c) A lower triangular matrix:
$$\begin{bmatrix}a&0&0&0&0&0\\b&c&0&0&0&0\\d&e&f&0&0&0\\g&h&i&j&0&0\\k&l&m&n&o&0\\p&q&r&s&t&u\end{bmatrix}$$

(d) A tridiagonal matrix:
$$\begin{bmatrix}a&b&0&0&0&0\\c&d&e&0&0&0\\0&f&g&h&0&0\\0&0&i&j&k&0\\0&0&0&l&m&n\\0&0&0&0&o&p\end{bmatrix}$$
