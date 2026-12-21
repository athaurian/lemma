---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q02"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 4.11, Exercise Set 4.11"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es411"
question_number: 2
question_label: "2"
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q02.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 301 / book p. 287)"
rubric_files: []
has_diagram: false
---

## Problem

Use the method of Example 1 to find an equation for the image of the line $y = -4x + 3$ under multiplication by the matrix

$$A = \begin{bmatrix} 4 & -3 \\ 3 & -2 \end{bmatrix}.$$

## Hint

Invert $A$ to write the preimage coordinates in terms of the image coordinates, then substitute into $y = -4x + 3$.

## Solution

Let $(x, y)$ be a point on the line and let $(x', y') = A(x, y)$ be its image, so

$$x' = 4x - 3y, \qquad y' = 3x - 2y.$$

Since $\det A = 4 \cdot (-2) - (-3) \cdot 3 = -8 + 9 = 1$, the inverse is

$$A^{-1} = \begin{bmatrix} -2 & 3 \\ -3 & 4 \end{bmatrix},$$

so the preimage of $(x', y')$ is

$$x = -2x' + 3y', \qquad y = -3x' + 4y'.$$

Substituting these into $y = -4x + 3$ gives

$$-3x' + 4y' = -4(-2x' + 3y') + 3 = 8x' - 12y' + 3,$$

hence

$$16y' = 11x' + 3, \qquad y' = \frac{11}{16}x' + \frac{3}{16}.$$

Dropping the primes, the image is the line

$$y = \frac{11}{16}x + \frac{3}{16}.$$

As a check, the image of $(0, 3)$ is $(-9, -6)$. The image of $(1, -1)$ is $(7, 5)$. Both satisfy the equation above.
