---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q105"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 2.1 (Determinants by Cofactor Expansion)"
paper_slug: "alin-anton-11e-es21"
question_number: 33
question_label: "33"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 126)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 748, Answers to Exercises)"
has_diagram: false
---

## Problem

In each part, show that the value of the determinant is independent of $\theta$.

(a)
$$\begin{vmatrix} \sin\theta & \cos\theta \\ -\cos\theta & \sin\theta \end{vmatrix}$$

(b)
$$\begin{vmatrix} \sin\theta & \cos\theta & 0 \\ -\cos\theta & \sin\theta & 0 \\ \sin\theta - \cos\theta & \sin\theta + \cos\theta & 1 \end{vmatrix}$$

## Hint

Expand each determinant and use $\sin^2\theta + \cos^2\theta = 1$.

## Solution

(a) Expanding the $2 \times 2$ determinant:

$$\begin{vmatrix} \sin\theta & \cos\theta \\ -\cos\theta & \sin\theta \end{vmatrix} = (\sin\theta)(\sin\theta) - (\cos\theta)(-\cos\theta) = \sin^2\theta + \cos^2\theta = 1.$$

(b) Expand along the third column $(0, 0, 1)^{T}$. Only the entry $1$ in position $(3,3)$ contributes, with cofactor sign $(-1)^{3+3} = +1$:

$$\begin{vmatrix} \sin\theta & \cos\theta & 0 \\ -\cos\theta & \sin\theta & 0 \\ \sin\theta - \cos\theta & \sin\theta + \cos\theta & 1 \end{vmatrix} = 1 \cdot \begin{vmatrix} \sin\theta & \cos\theta \\ -\cos\theta & \sin\theta \end{vmatrix} = 1.$$

Both values equal $1$ for every $\theta$, hence neither determinant depends on $\theta$.

## Rubric Notes

Official answer (Answers to Exercises, p. 748): 33. (a) The determinant is 1. (b) The determinant is 1.
