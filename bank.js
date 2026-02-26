function bankAccount(user) {
    if (user.balance > 0) {
        return "Account Active";
    }
    return "Insufficient Balance";
}

module.exports = bankAccount;
