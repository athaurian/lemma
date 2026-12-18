---
id: "calc1-notes-varberg-calculus-c0366-q26"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.6 - Moments and Center of Mass"
paper_slug: "calc1-notes-varberg-calculus-c0366"
question_number: 26
question_label: "6.6 Exercise 26"
points: null
language: "en"
topics:
  - "integral-applications"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0366-q26.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 362)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Use Pappus's Theorem to find the volume of the torus obtained when the region inside the circle $x^2 + y^2 = a^2$ is revolved about the line $x = 2a$.

## Hint

The centroid of a disk is its center; the distance from the center to the line $x = 2a$ is $2a$.

## Solution

The region is a disk of area $A = \pi a^2$ whose centroid is the origin. The distance from the centroid to the axis $x = 2a$ is $2a$. By Pappus's Theorem,
$$V = 2\pi(2a)(\pi a^2) = \boxed{4\pi^2 a^3}.$$
(As a check, a torus with tube radius $a$ and distance $R = 2a$ from the axis to the tube center has volume $2\pi^2 a^2 R = 4\pi^2a^3$.)
