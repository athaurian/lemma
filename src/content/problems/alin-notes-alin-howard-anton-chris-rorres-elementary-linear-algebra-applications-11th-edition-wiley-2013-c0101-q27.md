---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q27"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 1.10 (Leontief Input-Output Models)"
paper_slug: "alin-anton-11e-es110"
question_number: 1
question_label: "1"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 114)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 747, Answers to Exercises)"
has_diagram: false
---
## Problem

An automobile mechanic (M) and a body shop (B) use each other's services. For each \$1.00 of business that M does, it uses \$0.50 of its own services and \$0.25 of B's services, and for each \$1.00 of business that B does it uses \$0.10 of its own services and \$0.25 of M's services.

(a) Construct a consumption matrix for this economy.

(b) How much must M and B each produce to provide customers with \$7000 worth of mechanical work and \$14,000 worth of body work?

## Hint

Build the consumption matrix column by column: column M lists what one dollar of M's business consumes from M and from B. Then solve $(I - C)x = d$ with $d = \begin{bmatrix}7000\\ 14000\end{bmatrix}$.

## Solution

(a) Producing \$1.00 of M's business uses \$0.50 of M and \$0.25 of B, and producing \$1.00 of B's business uses \$0.25 of M and \$0.10 of B. Taking M and B as the columns,

$$C = \begin{bmatrix}0.50 & 0.25\\ 0.25 & 0.10\end{bmatrix}.$$

(b) The demand vector is $d = \begin{bmatrix}7000\\ 14000\end{bmatrix}$, so we solve the Leontief equation $(I - C)x = d$:

$$I - C = \begin{bmatrix}0.50 & -0.25\\ -0.25 & 0.90\end{bmatrix}, \qquad \det(I - C) = 0.45 - 0.0625 = 0.3875 = \frac{31}{80}.$$

$$x = (I - C)^{-1}d = \frac{80}{31}\begin{bmatrix}0.90 & 0.25\\ 0.25 & 0.50\end{bmatrix}\begin{bmatrix}7000\\ 14000\end{bmatrix} = \frac{1}{31}\begin{bmatrix}784000\\ 700000\end{bmatrix} \approx \begin{bmatrix}25{,}290.32\\ 22{,}580.65\end{bmatrix}.$$

So M must produce about \$25,290.32 of mechanical work and B about \$22,580.65 of body work.

## Rubric Notes

1. (a) $\begin{bmatrix}0.50 & 0.25\\ 0.25 & 0.10\end{bmatrix}$

(b) M must produce approximately \$25,290.32 worth of mechanical work and B must produce approximately \$22,580.65 worth of body work