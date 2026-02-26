function bankAccount(user, action, amount = 0) {

    if (action === "deposit") {
        user.balance += amount;
        return "Transaction Successful";
    }

    if (action === "withdraw") {
        if (user.balance >= amount) {
            user.balance -= amount;
            return "Transaction Successful";
        } else {
            return "Insufficient Funds";
        }
    }

    if (user.balance > 0) {
        return "Account Active";
    }

    return "Insufficient Balance";
}

module.exports = bankAccount;
