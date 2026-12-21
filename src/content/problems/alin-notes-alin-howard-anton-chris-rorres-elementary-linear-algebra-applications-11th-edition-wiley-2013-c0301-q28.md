---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q28"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 4.11, Exercise Set 4.11"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es411"
question_number: 28
question_label: "28"
language: "en"
topics:
  - "linear-transformations"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 302 / book p. 288)"
rubric_files: []
references:
  - kind: problem
    label: "Exercise 27"
    source: "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf"
    page: 302
    excerpt: 'Prove part (a) of Theorem 4.11.1. [Hint: A line in the plane has an equation of the form $Ax + By + C = 0$, where $A$ and $B$ are not both zero. Use the method of Example 1 to show that the image of this line under multiplication by the invertible matrix $\begin{bmatrix} a & b \\ c & d \end{bmatrix}$ has the equation $A^{prime}x + B^{prime}y + C = 0$, where $A^{prime} = (dA - cB)/(ad - bc)$ and $B^{prime} = (-bA + aB)/(ad - bc)$. Then show that $A^{prime}$ and $B^{prime}$ are not both zero to conclude that the image is a line.]'
has_diagram: false
---

## Problem

Use the hint in Exercise 27 to prove parts (b) and (c) of Theorem 4.11.1.

## Hint

Part (b) is the case $C = 0$ of the computation in Exercise 27. For part (c), write two parallel lines with the same normal vector and compare their images.

## Solution

We use the notation of Exercise 27: the line $\alpha x + \beta y + \gamma = 0$ has image

$$A'x' + B'y' + \gamma = 0, \qquad A' = \frac{\alpha d - \beta c}{\Delta}, \quad B' = \frac{-\alpha b + \beta a}{\Delta},$$

where $\Delta = ad - bc \ne 0$ and $(A', B') \ne (0,0)$.

Part (b): the image of a line through the origin is a line through the origin.

A line through the origin has equation $\alpha x + \beta y = 0$, that is, $\gamma = 0$. Its image is

$$A'x' + B'y' = 0,$$

with $(A', B') \ne (0,0)$. This is a line, and it passes through the origin $(0,0)$. Hence the image of a line through the origin is a line through the origin.

Part (c): the images of parallel lines are parallel lines.

Two parallel lines can be written with the same left side,

$$\alpha x + \beta y + \gamma_1 = 0 \qquad \text{and} \qquad \alpha x + \beta y + \gamma_2 = 0,$$

where $(\alpha, \beta) \ne (0,0)$ and $\gamma_1 \ne \gamma_2$. By the computation above, their images are

$$A'x' + B'y' + \gamma_1 = 0 \qquad \text{and} \qquad A'x' + B'y' + \gamma_2 = 0,$$

with the same coefficients $(A', B') \ne (0,0)$ and different constants. Two lines with proportional normal vectors are parallel, so the images are parallel. They are also distinct, since $\gamma_1 \ne \gamma_2$.
