---
id: "dm1-notes-rosen-discrete-math-8e-c0354-q068"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.1 Exercises"
paper_slug: "dm1-rosen-8e-c0354-s51"
question_number: 68
question_label: "68*"
points: null
language: "en"
topics:
  - "mathematical-induction"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (book p. 353)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

A guest at a party is a celebrity if this person is known by every other guest, but knows none of them. There is at most one celebrity at a party, for if there were two, they would know each other. A particular party may have no celebrity. Your assignment is to find the celebrity, if one exists, at a party, by asking only one type of question, asking a guest whether they know a second guest. Everyone must answer your questions truthfully. That is, if Alice and Bob are two people at the party, you can ask Alice whether she knows Bob, she must answer correctly. Use mathematical induction to show that if there are $n$ people at the party, then you can find the celebrity, if there is one, with $3(n-1)$ questions. [Hint: First ask a question to eliminate one person as a celebrity. Then use the inductive hypothesis to identify a potential celebrity. Finally, ask two more questions to determine whether that person is actually a celebrity.]

## Hint

One question "does $x$ know $y$?" eliminates either $x$ (if yes) or $y$ (if no) as a celebrity. Induct on $n$ and use two final questions to test the surviving candidate.

## Solution

Let $P(n)$ be: among $n$ people, a celebrity (if any) can be found with $3(n-1)$ questions.

**Basis step ($n = 1$).** The single person is a celebrity by convention and $3 \cdot 0 = 0$ questions are needed.

**Inductive step.** Assume $P(k)$. Given $k+1$ people, pick two, $x$ and $y$, and ask $x$ whether they know $y$. If yes, $x$ is not a celebrity (a celebrity knows nobody), and if no, $y$ is not a celebrity (everyone knows the celebrity). In either case one person is eliminated with one question. Apply the inductive hypothesis to the remaining $k$ people, using $3(k-1)$ questions, to obtain a candidate $c$ who is a celebrity among those $k$ if any celebrity exists there. Finally ask the two questions "does $x$ know $c$?" and "does $c$ know $x$?" (where $x$ is the eliminated person). The candidate $c$ is a celebrity among all $k+1$ people exactly when $x$ knows $c$ and $c$ does not know $x$, since $c$'s relations with the other $k-1$ people were already settled. The total is $1 + 3(k-1) + 2 = 3k = 3((k+1)-1)$ questions. This proves $P(k+1)$.

**Conclusion.** By mathematical induction, $P(n)$ holds for every positive integer $n$.
