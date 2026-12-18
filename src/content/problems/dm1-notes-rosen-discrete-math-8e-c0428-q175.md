---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q175"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.3 - Permutations and Combinations"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 48
question_label: "6.3 Exercise 48"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q175.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 460)"
rubric_files: []
has_diagram: false
---

## Problem

This procedure is used to break ties in games in the championship round of the World Cup soccer tournament. Each team selects five players in a prescribed order. Each of these players takes a penalty kick, with a player from the first team followed by a player from the second team and so on, following the order of players specified. If the score is still tied at the end of the 10 penalty kicks, this procedure is repeated. If the score is still tied after 20 penalty kicks, a sudden-death shootout occurs, with the first team scoring an unanswered goal victorious.

a) How many different scoring scenarios are possible if the game is settled in the first round of 10 penalty kicks, where the round ends once it is impossible for a team to equal the number of goals scored by the other team?

b) How many different scoring scenarios for the first and second groups of penalty kicks are possible if the game is settled in the second round of 10 penalty kicks?

c) How many scoring scenarios are possible for the full set of penalty kicks if the game is settled with no more than 10 total additional kicks after the two rounds of five kicks for each team?

## Hint

Model each kick as goal or miss and stop as soon as one team's lead exceeds the other team's remaining kicks. Count the terminal histories with a recursion over (kicks taken, goals scored).

## Solution

Model each kick as a goal or a miss, with the teams kicking alternately (team A first) and stopping as soon as one team leads by more than the other team has kicks left.

a) Counting terminal histories within the first 10 kicks gives **$\boxed{420}$**.

b) The first round must be tied after 10 kicks: $\sum_{a} \binom{5}{a}^2 = 252$ sequences. In the second round 420 histories are terminal, giving $252 \cdot 420 = \boxed{105{,}840}$ scenarios.

c) After 20 tied kicks ($252 \cdot 252$ scenarios) the sudden-death pairs each have 4 outcomes: both score or both miss (continue, 2 ways) or one scores (game over, 2 ways). A game settled in at most 5 extra pairs has $2 + 4 + 8 + 16 + 32 = 62$ sudden-death histories, giving $252^2 \cdot 62 = \boxed{3{,}937{,}248}$ full scenarios.
