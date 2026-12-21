---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q27"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 4.11, Exercise Set 4.11"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es411"
question_number: 27
question_label: "27"
language: "en"
topics:
  - "linear-transformations"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 302 / book p. 288)"
rubric_files: []
has_diagram: false
---

## Problem

Prove part (a) of Theorem 4.11.1. [Hint: A line in the plane has an equation of the form $Ax + By + C = 0$, where $A$ and $B$ are not both zero. Use the method of Example 1 to show that the image of this line under multiplication by the invertible matrix

$$\begin{bmatrix} a & b \\ c & d \end{bmatrix}$$

has the equation $A'x + B'y + C = 0$, where

$$A' = (dA - cB)/(ad - bc) \qquad \text{and} \qquad B' = (-bA + aB)/(ad - bc).$$

Then show that $A'$ and $B'$ are not both zero to conclude that the image is a line.]

## Hint

Write the line as $\alpha x + \beta y + \gamma = 0$, invert the matrix, substitute the preimage coordinates, and show the new coefficients cannot both vanish.

## Solution

Part (a) of Theorem 4.11.1 says that the image of a straight line under multiplication by an invertible matrix is a straight line.

Let the line be

$$\alpha x + \beta y + \gamma = 0,$$

where $\alpha$ and $\beta$ are not both zero, and let

$$M = \begin{bmatrix} a & b \\ c & d \end{bmatrix}, \qquad \Delta = \det M = ad - bc \ne 0.$$

A point $(x', y')$ lies in the image exactly when its preimage $(x, y)$ lies on the line. Since

$$\begin{bmatrix} x \\ y \end{bmatrix} = M^{-1}\begin{bmatrix} x' \\ y' \end{bmatrix} = \frac{1}{\Delta}\begin{bmatrix} d x' - b y' \\ -c x' + a y' \end{bmatrix},$$

substitution gives

$$\alpha\,\frac{d x' - b y'}{\Delta} + \beta\,\frac{-c x' + a y'}{\Delta} + \gamma = 0.$$

Collecting terms,

$$\frac{\alpha d - \beta c}{\Delta}\,x' + \frac{-\alpha b + \beta a}{\Delta}\,y' + \gamma = 0.$$

With $A = \alpha$, $B = \beta$, $C = \gamma$ this is

$$A'x' + B'y' + C = 0, \qquad A' = \frac{dA - cB}{ad - bc}, \quad B' = \frac{-bA + aB}{ad - bc}.$$

It remains to show that $A'$ and $B'$ are not both zero. Suppose they were. Then

$$dA - cB = 0 \qquad \text{and} \qquad -bA + aB = 0,$$

that is,

$$\begin{bmatrix} d & -c \\ -b & a \end{bmatrix}\begin{bmatrix} A \\ B \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \end{bmatrix}.$$

The determinant of this coefficient matrix is $da - cb = \Delta \ne 0$, so the only solution is $A = B = 0$, contradicting the assumption that $A$ and $B$ are not both zero. Hence $(A', B') \ne (0,0)$, the equation $A'x' + B'y' + C = 0$ is the equation of a line, and the image of the original line is that line.
