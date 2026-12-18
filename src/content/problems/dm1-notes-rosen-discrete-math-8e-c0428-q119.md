---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q119"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.2 - The Pigeonhole Principle"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 41
question_label: "6.2 Exercise 41"
points: null
language: "en"
topics:
  - "counting-rules"
proposed_topics:
  - "pigeonhole-principle"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q119.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 451)"
rubric_files: []
has_diagram: false
references:
  - kind: example
    label: Example 9
    source: /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf
    page: 446
    excerpt: 'EXAMPLE 9 Suppose that a computer science laboratory has 15 workstations and 10 servers. A cable can be used to directly connect a workstation to a server. For each server, only one direct connection to that server can be active at any time. We want to guarantee that at any time any set of 10 or fewer workstations can simultaneously access diﬀerent servers via direct connections. Although we could do this by connecting every workstation directly to every server (using 150 connections), what is the minimum number of direct connections needed to achieve this goal? Solution: Suppose that we label the workstations W1 , W2 , … , W15 and the servers S1 , S2 , … , S10 .'

---

## Problem

Find the least number of cables required to connect 100 computers to 20 printers to guarantee that every subset of 20 computers can directly access 20 different printers. (Here, the assumptions about cables and computers are the same as in Example 9.) Justify your answer.

## Hint

Generalize Exercise 40: each printer must be disconnected from at most 19 computers.

## Solution

As in Exercise 40, every 20-subset of computers must be matchable to the 20 printers, which by Hall's theorem means each printer is disconnected from at most 19 computers, that is, connected to at least $100 - 19 = 81$ computers.

Hence at least $20 \cdot 81 = \boxed{1620}$ cables are needed, and 1620 suffice (connect printer $j$ to 81 computers in any balanced pattern, for example cyclically).
