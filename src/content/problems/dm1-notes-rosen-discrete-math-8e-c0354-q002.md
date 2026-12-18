---
id: "dm1-notes-rosen-discrete-math-8e-c0354-q002"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.1 Exercises"
paper_slug: "dm1-rosen-8e-c0354-s51"
question_number: 2
question_label: "2"
points: null
language: "en"
topics:
  - "mathematical-induction"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (book p. 350)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Suppose that you know that a golfer plays the first hole of a golf course with an infinite number of holes and that if this golfer plays one hole, then the golfer goes on to play the next hole. Prove that this golfer plays every hole on the course.

## Hint

This is the induction schema in disguise: the first hole is the basis step and playing one hole implies playing the next is the inductive step.

## Solution

Let $P(n)$ be the proposition that the golfer plays hole $n$.

**Basis step.** $P(1)$ is true by hypothesis: the golfer plays the first hole.

**Inductive step.** Assume $P(k)$ is true for an arbitrary positive integer $k$, that is, the golfer plays hole $k$. By hypothesis, playing one hole means the golfer goes on to play the next hole, so the golfer plays hole $k+1$. This is $P(k+1)$.

**Conclusion.** By the principle of mathematical induction, $P(n)$ is true for every positive integer $n$, hence the golfer plays every hole on the course.
