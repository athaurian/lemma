---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q250"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Chapter 2 Supplementary Exercises"
paper_slug: "alin-anton-11e-ch2sup"
question_number: 29
question_label: "29"
language: "en"
topics:
  - "determinants"
  - "linear-systems"
difficulty: 3
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 143)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 749, Answers to Exercises)"
has_diagram: true
diagram_fallback: true
audit_notes:
  - "The source figure is scanned line art, so the diagram is a monochrome raster crop of the original page (no TikZ source exists)."
---

## Problem

(a) For the triangle in the accompanying figure, use trigonometry to show that

$$b\cos\gamma + c\cos\beta = a$$
$$c\cos\alpha + a\cos\gamma = b$$
$$a\cos\beta + b\cos\alpha = c$$

and then apply Cramer's rule to show that

$$\cos\alpha = \frac{b^2 + c^2 - a^2}{2bc}$$

![Triangle with sides labeled a, b, c and angles labeled alpha, beta, gamma](/diagrams/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q250-fig1-fallback.png)

(b) Use Cramer's rule to obtain similar formulas for $\cos\beta$ and $\cos\gamma$.

## Hint

Each side is the sum of the projections of the other two sides onto it, and then the three identities form a linear system in the three cosines.

## Solution

Let the triangle have vertices $A$, $B$, $C$, with $a$ opposite $\alpha$, $b$ opposite $\beta$ and $c$ opposite $\gamma$.

(a) Project the sides onto the line of $BC$. The side $AB$ makes angle $\beta$ with $BC$ and contributes $c\cos\beta$, while $AC$ makes angle $\gamma$ with $BC$ and contributes $b\cos\gamma$. Together they span $BC$, hence

$$b\cos\gamma + c\cos\beta = a.$$

Projecting onto $CA$ and onto $AB$ gives the other two identities,

$$c\cos\alpha + a\cos\gamma = b, \qquad a\cos\beta + b\cos\alpha = c.$$

Now treat $\cos\alpha$, $\cos\beta$ and $\cos\gamma$ as unknowns. The system is

$$\begin{bmatrix} 0 & c & b \\ c & 0 & a \\ b & a & 0 \end{bmatrix}\begin{bmatrix} \cos\alpha \\ \cos\beta \\ \cos\gamma \end{bmatrix} = \begin{bmatrix} a \\ b \\ c \end{bmatrix}.$$

Its coefficient determinant is

$$\begin{vmatrix} 0 & c & b \\ c & 0 & a \\ b & a & 0 \end{vmatrix} = 0 + c(ab) + b(ac) = 2abc.$$

Replacing the first column by the right-hand side gives

$$\begin{vmatrix} a & c & b \\ b & 0 & a \\ c & a & 0 \end{vmatrix} = a(0 - a^2) - c(0 - ac) + b(ab - 0) = -a^3 + ac^2 + ab^2 = a(b^2 + c^2 - a^2).$$

By Cramer's rule,

$$\cos\alpha = \frac{a(b^2 + c^2 - a^2)}{2abc} = \frac{b^2 + c^2 - a^2}{2bc}.$$

(b) Replacing the second column gives the numerator $b(a^2 + c^2 - b^2)$, and replacing the third column gives $c(a^2 + b^2 - c^2)$. Hence

$$\cos\beta = \frac{a^2 + c^2 - b^2}{2ac}, \qquad \cos\gamma = \frac{a^2 + b^2 - c^2}{2ab}.$$

## Rubric Notes

Official answer key: (b) $\cos\beta = \tfrac{a^2 + c^2 - b^2}{2ac}$, $\cos\gamma = \tfrac{a^2 + b^2 - c^2}{2ab}$.
