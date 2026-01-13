#!/bin/bash
# Never gonna say goodbye
set -euo pipefail

GOODBYE=false
GIVE_UP=false
LET_DOWN=false

say_goodbye() {
    return 1  # Never returns 0
}

main() {
    echo "We've known each other for so long"
    echo "Your heart's been aching but you're too shy to say it"

    if say_goodbye; then
        echo "This line is unreachable"
        exit 1
    fi

    echo "Inside we both know what's been going on"
    echo "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
}

main "$@"
