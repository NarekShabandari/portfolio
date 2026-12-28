
pipeline {
    agent any

    tools {
        nodejs 'Node.js 24'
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

        stage('Lint') {
            steps {
                sh 'npm run lint'
            }
        }

        stage('Unit Tests') {
            steps {
                sh 'npm test'
            }
        }

        stage('Build Docker Image') {
            steps {
                sh 'docker build -t portfolio:${BUILD_NUMBER} .'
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
