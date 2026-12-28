
pipeline {
    agent any

    tools {
        nodejs 'Node.js 24'
    }

    environment {
        GHCR_IMAGE = 'ghcr.io/narekshabandari/portfolio'
    }

    options {
        timestamps()
        disableConcurrentBuilds()
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                sh 'npm ci'
            }
        }

        stage('Build Docker Image') {
            steps {
                sh 'docker build -t portfolio:${BUILD_NUMBER} .'
            }
        }

        stage('Push Image to GHCR') {
            steps {
                withCredentials([
                    usernamePassword(
                        credentialsId: 'ghcr-credentials',
                        usernameVariable: 'GHCR_USER',
                        passwordVariable: 'GHCR_TOKEN'
                    )
                ]) {
                    sh '''
                        set +x

                        printf '%s' "$GHCR_TOKEN" | docker login ghcr.io \
                            --username "$GHCR_USER" \
                            --password-stdin

                        docker tag portfolio:${BUILD_NUMBER} \
                            ${GHCR_IMAGE}:${BUILD_NUMBER}

                        docker push ${GHCR_IMAGE}:${BUILD_NUMBER}

                        docker tag portfolio:${BUILD_NUMBER} \
                            ${GHCR_IMAGE}:latest

                        docker push ${GHCR_IMAGE}:latest

                        docker logout ghcr.io
                    '''
                }
            }
        }
    }

    post {
        success {
            echo 'Portfolio CI pipeline completed successfully!'
        }

        failure {
            echo 'Portfolio CI pipeline failed. Check the stage logs.'
        }
    }
}
