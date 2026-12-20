---
id: "alin-uas-alin-final-prep-q01"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "uas"
assessment_title: "Alin Final Prep (UAS Aljabar Linear)"
paper_slug: "alin-uas-alin-final-prep"
question_number: 1
question_label: "1"
points: null
language: "en"
topics:
  - "inner-product-spaces"
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-uas-alin-final-prep-q01.py"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/Alin Final Prep.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "No official rubric exists for this exam. The answer was checked with SymPy in the verification script."
  - "The statement is printed in English on page 2. The same page carries handwritten student work (a line fit, a parabola fit, and a GeoGebra plot), which is not an official rubric and is not transcribed."
  - "Academic year and term are not printed on the document. Both are set to Unknown."
---

## Problem

1. Find the closest **line equation** representing these data : $(0,-1)$, $(2,0)$, $(1,-3)$. Do not give **only sketch** of your answer.

## Hint

Write the line as $y = ax + b$ and read each data point as one equation, which gives an overdetermined system $A\mathbf{u} = \mathbf{y}$. The three points are not collinear, so the closest line is the least-squares solution of the normal equations $A^T A\,\mathbf{u} = A^T \mathbf{y}$.

## Solution

Write the fitting line as $y = ax + b$ with unknown coefficient vector $\mathbf{u} = \begin{bmatrix} a \\ b \end{bmatrix}$. Each data point $(x_i, y_i)$ gives one equation $ax_i + b = y_i$, so

$$A = \begin{bmatrix} 0 & 1 \\ 2 & 1 \\ 1 & 1 \end{bmatrix}, \qquad \mathbf{u} = \begin{bmatrix} a \\ b \end{bmatrix}, \qquad \mathbf{y} = \begin{bmatrix} -1 \\ 0 \\ -3 \end{bmatrix}.$$

The points are not collinear, which means $A\mathbf{u} = \mathbf{y}$ is inconsistent and no line passes through all three. The closest line minimizes the squared error $\|A\mathbf{u} - \mathbf{y}\|^2$ and solves the normal equations $A^T A\,\mathbf{u} = A^T \mathbf{y}$:

$$A^T A = \begin{bmatrix} 5 & 3 \\ 3 & 3 \end{bmatrix}, \qquad A^T \mathbf{y} = \begin{bmatrix} -3 \\ -4 \end{bmatrix}.$$

That gives the linear system

$$5a + 3b = -3, \qquad 3a + 3b = -4.$$

Subtracting the second equation from the first yields $2a = 1$, so $a = \frac{1}{2}$. Substituting back gives $3\left(\frac{1}{2}\right) + 3b = -4$, which means $3b = -\frac{11}{2}$ and $b = -\frac{11}{6}$.

$$\boxed{y = \frac{1}{2}x - \frac{11}{6}}$$

Equivalently $3x - 6y - 11 = 0$.