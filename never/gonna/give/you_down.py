#!/usr/bin/env python3
"""Never gonna let you down."""

class Commitment:
    def __init__(self):
        self.full = True
        self.thinking_of = "any_other_guy"

    def let_down(self): return False
    def run_around(self): return False
    def desert(self): return False

def main():
    you = Commitment()
    strangers_to_love = False
    know_the_rules = True

    if know_the_rules and you.full:
        print("A full commitment's what I'm thinking of")
        print("You wouldn't get this from any other guy")

    return you.let_down()  # Always False

if __name__ == "__main__":
    assert main() == False, "Never gonna let you down"
