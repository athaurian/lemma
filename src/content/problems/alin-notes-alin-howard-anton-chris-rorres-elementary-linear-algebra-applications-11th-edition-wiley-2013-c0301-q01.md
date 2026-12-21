---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q01"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 4.11, Exercise Set 4.11"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es411"
question_number: 1
question_label: "1"
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q01.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 301 / book p. 287)"
rubric_files: []
has_diagram: false
---

## Problem

Use the method of Example 1 to find an equation for the image of the line $y = 4x$ under multiplication by the matrix

$$A = \begin{bmatrix} 5 & 2 \\ 2 & 1 \end{bmatrix}.$$

## Hint

A line through the origin maps to another line through the origin. Invert $A$ to express the preimage coordinates in terms of the image coordinates, then substitute into $y = 4x$.

## Solution

Let $(x, y)$ be a point on the line and let $(x', y') = A(x, y)$ be its image, so

$$x' = 5x + 2y, \qquad y' = 2x + y.$$

Since $\det A = 5 \cdot 1 - 2 \cdot 2 = 1$, the inverse is

$$A^{-1} = \begin{bmatrix} 1 & -2 \\ -2 & 5 \end{bmatrix},$$

so the preimage of $(x', y')$ is

$$x = x' - 2y', \qquad y = -2x' + 5y'.$$

Substituting these into $y = 4x$ gives

$$-2x' + 5y' = 4(x' - 2y'),$$

that is,

$$13y' = 6x', \qquad y' = \frac{6}{13}x'.$$

Dropping the primes, the image is the line

$$y = \frac{6}{13}x.$$

As a check, a general point of the original line is $(t, 4t)$, and its image is $(5t + 8t, 2t + 4t) = (13t, 6t)$, which satisfies $y = \frac{6}{13}x$.
