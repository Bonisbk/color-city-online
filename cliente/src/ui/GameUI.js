import Phaser from "phaser";

export function createGameUI(networkManager, audioManager) {

    class HUDScene extends Phaser.Scene {

        constructor() {

            super("HUDScene");

            this.previousScore = 0;
            this.previousSession = null;
        }

        create() {

            const panel = this.add.graphics();

            panel.fillStyle(0x0F172A, 0.92);
            panel.fillRoundedRect(2, 2, 276, 326, 15);

            panel.lineStyle(2, 0xFFD700, 1);
            panel.strokeRoundedRect(2, 2, 276, 326, 15);

            this.add.text(18, 15, "COLOR CITY", {
                fontFamily: "Arial",
                fontSize: "23px",
                fontStyle: "bold",
                color: "#FFD700"
            });

            this.scoreText = this.add.text(
                18, 52, "Puntos: 0",
                {
                    fontSize: "22px",
                    color: "#FFFFFF"
                }
            );

            this.coinText = this.add.text(
                18, 82, "Monedas: 0",
                {
                    fontSize: "17px",
                    color: "#FFD700"
                }
            );

            this.missionText = this.add.text(
                18, 112, "Misión: recoge 5 monedas",
                {
                    fontSize: "15px",
                    color: "#7CFC00"
                }
            );

            this.progress = this.add.graphics();

            this.add.text(18, 163, "CLASIFICACIÓN", {
                fontSize: "18px",
                fontStyle: "bold",
                color: "#00D2FF"
            });

            this.rankingText = this.add.text(
                18, 193, "Esperando jugadores...",
                {
                    fontSize: "15px",
                    color: "#FFFFFF",
                    lineSpacing: 6
                }
            );

            this.musicText = this.add.text(
                18, 299, "M: Activar sonido",
                {
                    fontSize: "15px",
                    color: "#FFD700"
                }
            );

            // Phaser detecta la tecla M.
            this.musicKey = this.input.keyboard.addKey(
                Phaser.Input.Keyboard.KeyCodes.M
            );
        }

        update() {

            // Activamos o desactivamos la música.
            if (
                Phaser.Input.Keyboard.JustDown(this.musicKey)
            ) {

                audioManager.toggle().then(enabled => {

                    this.musicText.setText(
                        enabled
                            ? "M: Desactivar sonido"
                            : "M: Activar sonido"
                    );
                });
            }

            const room = networkManager.room;

            if (!networkManager.connected || !room?.state?.players) {

                this.scoreText.setText("Sin conexión");
                this.rankingText.setText("Servidor desconectado");

                return;
            }

            const players = room.state.players;
            const ownPlayer = players.get(room.sessionId);

            if (!ownPlayer) return;

            const score = ownPlayer.score;
            const coins = Math.floor(score / 10);

            if (this.previousSession !== room.sessionId) {

                this.previousSession = room.sessionId;
                this.previousScore = score;
            }

            if (score > this.previousScore) {

                audioManager.playCoin();
            }

            this.previousScore = score;

            this.scoreText.setText(`Puntos: ${score}`);
            this.coinText.setText(`Monedas: ${coins}`);

            this.missionText.setText(
                coins >= 5
                    ? "¡MISIÓN COMPLETADA!"
                    : `Misión: ${coins}/5 monedas`
            );

            // Barra de progreso de la misión.
            this.progress.clear();

            this.progress.fillStyle(0x334155);
            this.progress.fillRoundedRect(
                18, 138, 240, 12, 6
            );

            this.progress.fillStyle(0x2ED573);

            const width = 240 * Math.min(coins / 5, 1);

            if (width > 0) {

                this.progress.fillRect(
                    18, 138, width, 12
                );
            }

            // Ordenamos los jugadores por puntuación.
            const ranking = [];

            players.forEach(player => {

                ranking.push({
                    name: player.name,
                    score: player.score
                });
            });

            ranking.sort((a, b) => b.score - a.score);

            this.rankingText.setText(

                ranking.slice(0, 4).map((player, index) => {

                    return `${index + 1}. ${player.name}: ${player.score}`;

                }).join("\n")
            );
        }
    }

    return new Phaser.Game({

        type: Phaser.CANVAS,
        width: 280,
        height: 330,
        parent: "phaser-ui",
        transparent: true,
        banner: false,

        scene: HUDScene,

        audio: {
            noAudio: true
        },

        render: {
            antialias: true
        }
    });
}