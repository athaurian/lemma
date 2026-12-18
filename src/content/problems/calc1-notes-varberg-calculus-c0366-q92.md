---
id: "calc1-notes-varberg-calculus-c0366-q92"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - 6.8 Chapter Review - Concepts Test"
paper_slug: "calc1-notes-varberg-calculus-c0366"
question_number: 13
question_label: "6.8 Concepts Test 13"
points: null
language: "en"
topics:
  - "integral-applications"
difficulty: 1
question_format: "true-false"
choices:
  - key: "true"
    text: "True"
  - key: "false"
    text: "False"
correct_choice: "true"
verification: "self-derived"
verification_script: null
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 370)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

If $\bar{x}$ is the center of mass of a system of masses $m_1, m_2, \ldots, m_n$ distributed along a line at points with coordinates $x_1, x_2, \ldots, x_n$, respectively, then $\sum (x_i - \bar{x})m_i = 0$.

Respond with true or false to each of the following assertions. Be prepared to justify your answer.

## Hint

The definition is $\bar{x} = \frac{\sum x_im_i}{\sum m_i}$; rearrange it.

## Solution

**True.** By definition $\bar{x}\sum m_i = \sum x_im_i$, so
$$\sum_i (x_i-\bar{x})m_i = \sum_i x_im_i - \bar{x}\sum_i m_i = 0.$$
This says the total moment about the center of mass vanishes, which is exactly what "balance point" means.
