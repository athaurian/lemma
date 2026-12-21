---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q67"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.6, Exercise Set 8.6"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es86"
question_number: 33
question_label: "33"
language: "en"
topics:
  - "linear-transformations"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 520)"
rubric_files: []
has_diagram: false
---

## Problem

Working with Proofs.

Prove part (a) of Theorem 8.6.1. [Hint: A line in the plane has an equation of the form $Ax + By + C = 0$, where $A$ and $B$ are not both zero. Use the method of Example 1 to show that the image of this line under multiplication by the invertible matrix

$$\begin{bmatrix} a & b \\ c & d \end{bmatrix}$$

has the equation $A'x + B'y + C = 0$, where

$$A' = (dA - cB)/(ad - bc)$$

and

$$B' = (-bA + aB)/(ad - bc).$$

Then show that $A'$ and $B'$ are not both zero to conclude that the image is a line.]

## Hint

Follow the hint: solve for $x$ and $y$ in terms of $x'$ and $y'$ using $M^{-1}$, substitute into $Ax + By + C = 0$, and collect terms.

## Solution

Let $M = \begin{bmatrix} a & b \\ c & d \end{bmatrix}$ be invertible, so $ad - bc \neq 0$, and let $(x', y') = M(x, y)$. Then

$$\begin{bmatrix} x \\ y \end{bmatrix} = M^{-1}\begin{bmatrix} x' \\ y' \end{bmatrix} = \frac{1}{ad - bc}\begin{bmatrix} d & -b \\ -c & a \end{bmatrix}\begin{bmatrix} x' \\ y' \end{bmatrix},$$

that is, $x = \frac{dx' - by'}{ad - bc}$ and $y = \frac{-cx' + ay'}{ad - bc}$. Substituting into $Ax + By + C = 0$ gives

$$\frac{A(dx' - by') + B(-cx' + ay')}{ad - bc} + C = 0,$$

and multiplying by $ad - bc$:

$$(dA - cB)x' + (-bA + aB)y' + C(ad - bc) = 0.$$

Dividing by $ad - bc$ yields $A'x' + B'y' + C = 0$ with $A' = \frac{dA - cB}{ad - bc}$ and $B' = \frac{-bA + aB}{ad - bc}$.

Finally, $(A', B') = (A, B)M^{-1}$. Since $(A, B) \neq (0, 0)$ and $M^{-1}$ is invertible, $(A', B') \neq (0, 0)$. Hence the image is a line, and since $M$ is onto, every point of that line is the image of a point of the original line.
