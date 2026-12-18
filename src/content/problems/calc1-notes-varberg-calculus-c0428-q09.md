---
id: "calc1-notes-varberg-calculus-c0428-q09"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Section 7.9 Chapter Review"
paper_slug: "calc1-notes-varberg-calculus-c0428"
question_number: 64
question_label: "7.9 Review Exercise 64"
points: null
language: "en"
topics:
  - "indefinite-integrals"
  - "integration-techniques"
proposed_topics:
  - "differential-equations"
  - "exponential-growth-and-decay"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0428-q09.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 428)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The book prints no answer key for the review exercises, so the result was checked with SymPy."
---

## Problem

Suppose that glucose is infused into the bloodstream of a patient at the rate of 3 grams per minute, but that the patient's body converts and removes glucose from its blood at a rate proportional to the amount present (with constant of proportionality $0.02$). Let $Q(t)$ be the amount present at time $t$, with $Q(0) = 120$.

(a) Write the differential equation for $Q$.

(b) Solve this differential equation.

(c) Determine what happens to $Q$ in the long run.

## Hint

The rate of change is the infusion rate minus the removal rate, $0.02Q$. The equation is separable or linear.

## Solution

(a) The infusion adds 3 grams per minute and the body removes $0.02Q$ grams per minute, so
$$\boxed{\frac{dQ}{dt} = 3 - 0.02Q, \qquad Q(0) = 120}.$$

(b) Separate the variables:
$$\frac{dQ}{3 - 0.02Q} = dt.$$
With $u = 3 - 0.02Q$, $du = -0.02\,dQ$, so the left side is $-50\ln|3-0.02Q|$ and
$$-50\ln|3-0.02Q| = t + C, \qquad 3 - 0.02Q = A e^{-t/50}.$$
Thus $Q = 150 - 50A e^{-t/50}$. The initial condition gives $120 = 150 - 50A$, so $A = 0.6$ and
$$Q(t) = \boxed{150 - 30 e^{-t/50}}.$$

(c) As $t \to \infty$, $e^{-t/50} \to 0$, so $Q(t) \to \boxed{150}$ grams. This is the equilibrium amount at which the infusion rate equals the removal rate, $3 = 0.02Q$.
