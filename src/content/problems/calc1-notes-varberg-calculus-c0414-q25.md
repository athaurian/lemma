---
id: "calc1-notes-varberg-calculus-c0414-q25"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Chapter 7 Review Sample Test"
paper_slug: "calc1-notes-varberg-calculus-c0414-sample-test"
question_number: 15
question_label: "Sample Test Problem 15"
points: null
language: "en"
topics:
  - "indefinite-integrals"
  - "integration-techniques"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 427)"
rubric_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 817, answers to odd-numbered problems)"
has_diagram: false
---

## Problem

$$\int \frac{\tan x}{\ln|\cos x|}\,dx$$

## Hint

Substitute $u = \ln|\cos x|$, since $du = -\tan x\,dx$.

## Solution

Let $u = \ln|\cos x|$. Then $du = -\tan x\,dx$, so
$$\int \frac{\tan x}{\ln|\cos x|}\,dx = -\int \frac{du}{u} = -\ln|u| + C = \boxed{-\ln|\ln|\cos x|| + C}.$$

## Rubric Notes

Official answer key: $-\ln|\ln|\cos x|| + C$.
