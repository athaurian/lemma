---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q257"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Chapter 2 Supplementary Exercises"
paper_slug: "alin-anton-11e-ch2sup"
question_number: 36
question_label: "36"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 144)"
rubric_files: []
has_diagram: false
---

## Problem

Without directly evaluating the determinant, show that

$$\begin{vmatrix} \sin\alpha & \cos\alpha & \sin(\alpha + \delta) \\ \sin\beta & \cos\beta & \sin(\beta + \delta) \\ \sin\gamma & \cos\gamma & \sin(\gamma + \delta) \end{vmatrix} = 0$$

## Hint

Use the addition formula for $\sin(\theta + \delta)$ and look for a linear relation between the columns.

## Solution

For every angle $\theta$,

$$\sin(\theta + \delta) = \sin\theta\cos\delta + \cos\theta\sin\delta.$$

Hence the third column is a linear combination of the first two,

$$\begin{bmatrix} \sin(\alpha + \delta) \\ \sin(\beta + \delta) \\ \sin(\gamma + \delta) \end{bmatrix} = \cos\delta\begin{bmatrix} \sin\alpha \\ \sin\beta \\ \sin\gamma \end{bmatrix} + \sin\delta\begin{bmatrix} \cos\alpha \\ \cos\beta \\ \cos\gamma \end{bmatrix}.$$

A determinant with linearly dependent columns is zero, so

$$\begin{vmatrix} \sin\alpha & \cos\alpha & \sin(\alpha + \delta) \\ \sin\beta & \cos\beta & \sin(\beta + \delta) \\ \sin\gamma & \cos\gamma & \sin(\gamma + \delta) \end{vmatrix} = 0.$$
