---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q196"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.7, Exercise Set 1.7"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es17"
question_number: 38
question_label: "38"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 88 / book p. 74)"
rubric_files: []
has_diagram: false
---

## Problem

On the basis of your experience with Exercise 37, devise a general test that can be applied to a formula for $a_{ij}$ to determine whether $A=[a_{ij}]$ is symmetric.

## Hint

A matrix is symmetric exactly when its formula is unchanged under swapping $i$ and $j$.

## Solution

The test is: interchange $i$ and $j$ in the formula for $a_{ij}$ and simplify. The matrix $A$ is symmetric if and only if the resulting expression is identically equal to $a_{ij}$ (equivalently, if the formula is a sum of terms each symmetric in $i$ and $j$). For example $i^2+j^2$ passes the test while $i^2-j^2$ does not.

More formally, $A$ is symmetric iff $a_{ij}=a_{ji}$ for all $1\le i,j\le n$, so one can also evaluate the formula symbolically at both $(i,j)$ and $(j,i)$ and check that the difference is identically zero.
